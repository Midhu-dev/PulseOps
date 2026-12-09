package PulseOps;

import jakarta.persistence.*;

import java.time.LocalDateTime;
@Entity
public class Incident {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "monitor_id")
    private Monitor monitor;
    private LocalDateTime startedAt;
    private LocalDateTime resolvedAt;
    private String status;

    public void setStartedAt(LocalDateTime startedAt) {
        this.startedAt = startedAt;
    }

    public void setResolvedAt(LocalDateTime resolvedAt) {
        this.resolvedAt = resolvedAt;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setMonitor(Monitor monitor) {
        this.id = monitor.getId();

    }
}

