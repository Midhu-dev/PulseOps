package PulseOps.repository;

import PulseOps.Monitoring.MonitoringResult;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MonitorResultRepo extends JpaRepository<MonitoringResult,Long> {


}
