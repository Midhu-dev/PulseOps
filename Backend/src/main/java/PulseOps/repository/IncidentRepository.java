package PulseOps.repository;

import PulseOps.Incident;
import PulseOps.Monitor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface IncidentRepository extends JpaRepository<Incident, Long> {

    Optional<Incident> findByMonitorAndStatus(Monitor monitor, String status);

}
