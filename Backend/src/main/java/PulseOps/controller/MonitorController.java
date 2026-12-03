package PulseOps.controller;

import PulseOps.Monitor;
import PulseOps.Monitoring.MonitoringResult;
import PulseOps.dto.MonitoringHistoryDTO;
import PulseOps.service.MonitorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/monitors")
public class MonitorController {
    private final MonitorService monitorService;

    public MonitorController(MonitorService monitorService){

        this.monitorService = monitorService;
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
