package PulseOps;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import org.hibernate.validator.constraints.URL;

@Entity
public class Monitor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false,length = 500)
    @NotBlank
    @Pattern(regexp = "^https?://.+",message = "Invalid url")
    private String url;
    @Column(nullable = false,length = 100)
    @NotBlank
    private String name;

    public Monitor(){

    }
    public Monitor(String name,String url){
        setName(name);
        setUrl(url);

    }

    public void setUrl(String url) {
        this.url = url;

    }

    public void setName(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public String getUrl() {
        return url;
    }

    public Long getId(){return id;}
}
