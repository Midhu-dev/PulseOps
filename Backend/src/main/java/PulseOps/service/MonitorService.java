package PulseOps.service;

import PulseOps.Monitor;
import PulseOps.Monitoring.MonitoringResult;
import PulseOps.dto.MonitoringHistoryDTO;
import PulseOps.repository.MonitorRepository;
import PulseOps.repository.MonitorResultRepo;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class MonitorService {

    private final MonitorRepository monitorRepository;
    private final MonitorResultRepo monitorResultRepo;
    public MonitorService(MonitorRepository monitorRepository,MonitorResultRepo monitorResultRepo){

        this.monitorRepository = monitorRepository;
        this.monitorResultRepo = monitorResultRepo;
    }

    public void insert(Monitor monitor) {

        monitorRepository.save(monitor);
    }

    public List<Monitor> display(){

        return monitorRepository.findAll();
    }

    public List<MonitoringHistoryDTO> getMonitoringHistory(){
        List<MonitoringResult> results = monitorResultRepo.findAll();
        List<MonitoringHistoryDTO> history = new ArrayList<>();
        for (MonitoringResult result : results) {
            Monitor monitor = monitorRepository
                    .findById(result.getMonitor_id())
                    .get();
            MonitoringHistoryDTO dto = new MonitoringHistoryDTO(
                    monitor.getName(),
                    monitor.getUrl(),
                    result.getTimestamp(),
                    result.getResult(),
                    result.getResponseTime(),
                    result.getStatusCode()
                    );
            history.add(dto);
        }
        return history;
    }


    public void update(Long id,Monitor changes){
        Monitor updated = monitorRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Monitor not found"
                ));
        updated.setName(changes.getName());
        updated.setUrl(changes.getUrl());
        monitorRepository.save(updated);
    }


    public List<MonitoringHistoryDTO> getHistoryByMonitorId(Long id) {

        List<MonitoringResult> results =
                monitorResultRepo.findHistoryByMonitorId(id);

        List<MonitoringHistoryDTO> history = new ArrayList<>();

        for (MonitoringResult result : results) {

            Monitor monitor = monitorRepository
                    .findById(result.getMonitor_id())
                    .get();

            MonitoringHistoryDTO dto = new MonitoringHistoryDTO(
                    monitor.getName(),
                    monitor.getUrl(),
                    result.getTimestamp(),
                    result.getResult(),
                    result.getResponseTime(),
                    result.getStatusCode()
            );

            history.add(dto);
        }

        return history;
    }

    public List<MonitoringHistoryDTO> getCurrentlyDown() {

        List<MonitoringResult> results =
                monitorResultRepo.findLatestResultForEachMonitor();

        List<MonitoringHistoryDTO> downMonitors = new ArrayList<>();

        for (MonitoringResult result : results) {

            if (result.getResult().equals("DOWN")) {

                Monitor monitor = monitorRepository
                        .findById(result.getMonitor_id())
                        .orElseThrow();

                MonitoringHistoryDTO dto = new MonitoringHistoryDTO(
                        monitor.getName(),
                        monitor.getUrl(),
                        result.getTimestamp(),
                        result.getResult(),
                        result.getResponseTime(),
                        result.getStatusCode()
                );

                downMonitors.add(dto);
            }
        }

        return downMonitors;
    }       


    public void del(Long id){
        Monitor updated = monitorRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Monitor not found"
                ));
        monitorRepository.deleteById(id);
    }

}
