package PulseOps.Monitoring;

import PulseOps.Monitor;
import jakarta.persistence.*;

import java.time.LocalDateTime;


@Entity
public class MonitoringResult {
    private long responsetime;
    private int statuscode;
    private String result;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long monitor_id;
    private LocalDateTime timestamp;

    public MonitoringResult(){}
    public MonitoringResult(Long monitor_id,long responsetime,int statuscode,String result){
        this.monitor_id = monitor_id;
        this.responsetime = responsetime;
        this.statuscode = statuscode;
        this.result = result;
        this.timestamp = LocalDateTime.now();
    }
    public long getResponseTime() {
        return this.responsetime;
    }

    public int getStatusCode() {
        return this.statuscode;
    }

    public String getResult() {
        return this.result;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public Long getMonitor_id() {
        return monitor_id;
    }
}
