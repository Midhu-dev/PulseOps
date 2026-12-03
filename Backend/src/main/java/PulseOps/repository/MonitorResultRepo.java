
package PulseOps.repository;

import PulseOps.Monitoring.MonitoringResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MonitorResultRepo extends JpaRepository<MonitoringResult, Long> {

    @Query("SELECT r FROM MonitoringResult r WHERE r.monitor_id = :monitorId")
    List<MonitoringResult> findHistoryByMonitorId(@Param("monitorId") Long monitorId);
}
