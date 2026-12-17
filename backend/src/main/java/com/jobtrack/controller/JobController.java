package com.jobtrack.controller;

import com.jobtrack.dto.JobRequest;
import com.jobtrack.dto.JobResponse;
import com.jobtrack.service.JobService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
public class JobController {
    private final JobService jobService;

    public JobController(JobService jobService) { this.jobService = jobService; }

    @GetMapping
    public List<JobResponse> getAll(Authentication auth) {
        return jobService.getAll(auth.getName());
    }

    @GetMapping("/{id}")
    public JobResponse getById(@PathVariable Long id, Authentication auth) {
        return jobService.getById(id, auth.getName());
    }

    @PostMapping
    public JobResponse create(@Valid @RequestBody JobRequest request, Authentication auth) {
        return jobService.create(request, auth.getName());
    }

    @PutMapping("/{id}")
    public JobResponse update(@PathVariable Long id, @Valid @RequestBody JobRequest request, Authentication auth) {
        return jobService.update(id, request, auth.getName());
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable Long id, Authentication auth) {
        jobService.delete(id, auth.getName());
        return Map.of("message", "Job application deleted");
    }

    @GetMapping("/stats")
    public Map<String, Long> stats(Authentication auth) {
        return jobService.getStats(auth.getName());
    }
}
