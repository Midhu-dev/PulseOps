package PulseOps.service;

import PulseOps.Incident;
import PulseOps.Monitor;
import PulseOps.repository.IncidentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class IncidentService {
    private final IncidentRepository incidentRepository;

    public IncidentService(IncidentRepository incidentRepository){
        this.incidentRepository = incidentRepository;
    }

    public void createIncident(Monitor monitor) {

        Optional<Incident> existingIncident =
                incidentRepository.findByMonitorAndStatus(monitor, "OPEN");

        if (existingIncident.isEmpty()) {

            Incident incident = new Incident();

            incident.setMonitor(monitor);
            incident.setStartedAt(LocalDateTime.now());
            incident.setStatus("OPEN");

            incidentRepository.save(incident);
        }
    }}
