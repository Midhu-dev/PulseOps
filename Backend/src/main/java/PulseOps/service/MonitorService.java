package PulseOps.service;

import PulseOps.Monitor;
import PulseOps.repository.MonitorRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MonitorService {

    private final MonitorRepository monitorRepository;

    public MonitorService(MonitorRepository monitorRepository){

        this.monitorRepository = monitorRepository;
    }

    public void insert(Monitor monitor) {

        monitorRepository.save(monitor);
    }

    public List<Monitor> display(){

        return monitorRepository.findAll();
    }
    public void update(Long id,Monitor changes){
        Monitor updated = monitorRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Monitor not found"
                ));
        updated.setName(changes.getName());
        updated.setUrl(changes.getUrl());
        monitorRepository.save(updated);
    }
    public void del(Long id){
        Monitor updated = monitorRepository.findById(id).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Monitor not found"
                ));
        monitorRepository.deleteById(id);
    }
}
