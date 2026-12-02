    package PulseOps.Monitoring;

    import PulseOps.Monitor;
    import PulseOps.repository.MonitorRepository;
    import PulseOps.repository.MonitorResultRepo;
    import org.springframework.scheduling.annotation.Scheduled;
    import org.springframework.stereotype.Component;

    import java.net.URI;
    import java.net.http.HttpClient;
    import java.net.http.HttpRequest;
    import java.net.http.HttpResponse;
    import java.time.Duration;
    import java.util.List;
    import java.util.concurrent.CompletableFuture;

    @Component
    public class MonitoringScheduler {
    private final HttpClient httpClient;
    private final MonitorRepository monitorRepository;
    private final MonitorResultRepo monitoringResultRepository;
    public MonitoringScheduler(
            MonitorRepository monitorRepository,
            MonitorResultRepo monitoringResultRepository){

    this.monitorRepository = monitorRepository;
    this.httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();
    this.monitoringResultRepository = monitoringResultRepository;
    }


    @Scheduled(fixedRate = 60000)
    public void fetchAllMonitors(){
    List<Monitor> monitors = monitorRepository.findAll();
    for (Monitor m : monitors){
    HttpRequest req = HttpRequest.newBuilder()
            .uri(URI.create(m.getUrl()))
            .GET()
            .timeout(Duration.ofSeconds(5))
            .build();
    long start = System.nanoTime();
    CompletableFuture<HttpResponse<String>> future =
            httpClient.sendAsync(
                    req,
                    HttpResponse.BodyHandlers.ofString()
            );
        future
                .thenApply(
                         response -> {
                             String res;
                             if (response.statusCode() >= 200 && response.statusCode() < 400) {
                                 res = "UP";
                             } else {
                                 res = "DOWN";
                             }
                             MonitoringResult result = new MonitoringResult(
                                     m.getId(),
                                     (System.nanoTime() - start) / 1_000_000,
                                     response.statusCode(),
                                     res);

                            return result;
                         }
                )
                .thenAccept(
                        result -> {
                            monitoringResultRepository.save(result);
                            System.out.println("Response time :" + result.getResponseTime());
                            System.out.println("Response : " + result.getResult());
                })
                .exceptionally(error ->{
                    MonitoringResult failure = new MonitoringResult(m.getId(),
                            (System.nanoTime() - start) / 1_000_000,
                            0,
                            "DOWN");
                    monitoringResultRepository.save(failure);
                    return null;

                });

    }
    }



    }
