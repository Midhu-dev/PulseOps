package PulseOps;

public class Monitor{
    private String name;
    private String url;
    public Monitor() {
    }
    Monitor(String name,String url){
        setName(name);
        setUrl(url);
    }
    public String getName(){
        return name;
    }

    public String getUrl() {
        return url;
    }

    public void setName(String name) {
        if(name.trim().isBlank()){
            throw new IllegalArgumentException("Invalid name");
        }
        this.name = name;
    }

    public void setUrl(String url){
        if(!url.isEmpty() && (url.startsWith("http://") || url.startsWith("https://")))
            this.url = url;
        else
        throw new IllegalArgumentException("Invalid url");


    }
}
