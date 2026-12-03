package PulseOps.dto;

import java.time.LocalDateTime;
import java.util.Date;

public class MonitoringHistoryDTO {
    String name;
    String url;
    LocalDateTime timestamp;
    String result;
    Long responsetime;
    int statuscode;

    public MonitoringHistoryDTO(String name, String url, LocalDateTime timestamp, String result, long responsetime, int statuscode){
        this.name = name;
        this.url = url;
        this.timestamp = timestamp;
        this.result = result;
        this.responsetime = (long) responsetime;
        this.statuscode = statuscode;
    }
    public String getName() {
        return name;
    }

    public String getUrl() {
        return url;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public String getResult() {
        return result;
    }

    public Long getResponsetime() {
        return responsetime;
    }

    public int getStatuscode() {
        return statuscode;
    }


}
