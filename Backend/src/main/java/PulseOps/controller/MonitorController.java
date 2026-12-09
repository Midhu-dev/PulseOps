package PulseOps.controller;

import PulseOps.Monitor;
import PulseOps.Monitoring.MonitoringEventService;
import PulseOps.Monitoring.MonitoringResult;
import PulseOps.dto.MonitoringHistoryDTO;
import PulseOps.service.MonitorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/monitors")
public class MonitorController {
    private final MonitorService monitorService;
    private final MonitoringEventService eventService;

    public MonitorController(MonitorService monitorService, MonitoringEventService eventService){

        this.monitorService = monitorService;
        this.eventService = eventService;
    }
    @GetMapping

    public ResponseEntity<List<Monitor>> getAll(){

        return ResponseEntity.ok(monitorService.display());
    }

    @GetMapping("/history")
    public List<MonitoringHistoryDTO> getMonitoringHistory() {
        return monitorService.getMonitoringHistory();
    }


    @GetMapping("/{id}/history")
    public List<MonitoringHistoryDTO> getHistoryByMonitorId(
            @PathVariable Long id) {
        return monitorService.getHistoryByMonitorId(id);
    }

    @GetMapping("/events")
    public SseEmitter connect() {
        return eventService.addEmitter();
    }

    @GetMapping("/currently-down")
    public List<MonitoringHistoryDTO> getCurrentlyDown() {
        return monitorService.getCurrentlyDown();
    }

    @PostMapping
    public ResponseEntity<String> add(@Valid @RequestBody Monitor monitor){
        monitorService.insert(monitor);
        return ResponseEntity.status(HttpStatus.CREATED).body("Moniter created sucessfully");
    }

    @PutMapping("{id}")
    public ResponseEntity<String> change(@PathVariable Long id,
                         @Valid @RequestBody Monitor monitor){
        monitorService.update(id,monitor);
        return ResponseEntity.ok("Monitor updated");
    }


    @DeleteMapping("{id}")
    public ResponseEntity<String> remove(@PathVariable Long id){
        monitorService.del(id);
        return ResponseEntity.ok("Deleted");
    }
}
