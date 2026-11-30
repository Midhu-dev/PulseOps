package PulseOps.controller;

import PulseOps.Monitor;
import PulseOps.service.MonitorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

public class MonitorController {
    private final MonitorService monitorService;

    public MonitorController(MonitorService monitorService){

        this.monitorService = monitorService;
    }

    @PostMapping("/api/monitors")
    public ResponseEntity<String> add(@Valid @RequestBody Monitor monitor){
        monitorService.insert(monitor);
        return ResponseEntity.status(HttpStatus.CREATED).body("Moniter created sucessfully");
    }


    @GetMapping("/api/monitors")

    public ResponseEntity<List<Monitor>> getAll(){

        return ResponseEntity.ok(monitorService.display());
    }

    @PutMapping("/api/monitors/{id}")
    public ResponseEntity<String> change(@PathVariable Long id,
                         @Valid @RequestBody Monitor monitor){
        monitorService.update(id,monitor);
        return ResponseEntity.ok("Monitor updated");
    }

    @DeleteMapping("/api/monitors/{id}")
    public ResponseEntity<String> remove(@PathVariable Long id){
        monitorService.del(id);
        return ResponseEntity.ok("Deleted");
    }
}
