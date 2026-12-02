package PulseOps.Monitoring;

import PulseOps.Monitor;
import jakarta.persistence.*;

@Entity
public class MonitoringResult {
    private long responsetime;
    private int statuscode;
    private String result;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long monitor_id;

    public MonitoringResult(){}
    public MonitoringResult(Long monitor_id,long responsetime,int statuscode,String result){
        this.monitor_id = monitor_id;
        this.responsetime = responsetime;
        this.statuscode = statuscode;
        this.result = result;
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
}
