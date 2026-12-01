package PulseOps.Monitoring;

public class MonitoringResult {
    private long responsetime;
    private int statuscode;
    private String result;

    public MonitoringResult(long responsetime,int statuscode,String result){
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
