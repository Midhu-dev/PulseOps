package PulseOps.Monitoring;

import PulseOps.dto.MonitoringHistoryDTO;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class MonitoringEventService {

    private final List<SseEmitter> emitters =
            new CopyOnWriteArrayList<>();

    public SseEmitter addEmitter() {

        SseEmitter emitter = new SseEmitter(0L);

        emitters.add(emitter);

        emitter.onCompletion(() -> emitters.remove(emitter));
        emitter.onTimeout(() -> emitters.remove(emitter));
        emitter.onError(error -> emitters.remove(emitter));

        return emitter;
    }

    public void broadcast(MonitoringHistoryDTO dto) {

        for (SseEmitter emitter : emitters) {
            try {
                emitter.send(dto);
            } catch (IOException e) {
                emitters.remove(emitter);
            }
        }
    }
    }