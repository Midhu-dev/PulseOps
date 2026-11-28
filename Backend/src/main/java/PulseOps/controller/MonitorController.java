package PulseOps.controller;
import PulseOps.Monitor;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MonitorController {
    @GetMapping("/api/monitors/status")
    public String status(){
        return "PulseOps Backend is Running!";
    }
    @PostMapping("/api/monitors")

    public String add(@RequestBody Monitor monitor){
        return "Monitor received: " + monitor.getName();
    }

}
