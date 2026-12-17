package com.jobtrack.service;

import com.jobtrack.dto.JobRequest;
import com.jobtrack.dto.JobResponse;
import com.jobtrack.entity.JobApplication;
import com.jobtrack.entity.User;
import com.jobtrack.repository.JobRepository;
import com.jobtrack.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
public class JobService {
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobService(JobRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    public List<JobResponse> getAll(String email) {
        User user = getUser(email);
        return jobRepository.findAllByUserIdOrderByAppliedDateDesc(user.getId())
                .stream().map(JobResponse::from).toList();
    }

    public JobResponse getById(Long id, String email) {
        User user = getUser(email);
        return JobResponse.from(findOwnedJob(id, user.getId()));
    }

    public JobResponse create(JobRequest request, String email) {
        User user = getUser(email);
        JobApplication job = new JobApplication();
        copyRequest(request, job);
        job.setUser(user);
        if (job.getAppliedDate() == null) job.setAppliedDate(LocalDate.now());
        if (job.getStatus() == null || job.getStatus().isBlank()) job.setStatus("APPLIED");
        return JobResponse.from(jobRepository.save(job));
    }

    public JobResponse update(Long id, JobRequest request, String email) {
        User user = getUser(email);
        JobApplication job = findOwnedJob(id, user.getId());
        copyRequest(request, job);
        return JobResponse.from(jobRepository.save(job));
    }

    public void delete(Long id, String email) {
        User user = getUser(email);
        jobRepository.delete(findOwnedJob(id, user.getId()));
    }

    public Map<String, Long> getStats(String email) {
        Long userId = getUser(email).getId();
        return Map.of(
            "total", jobRepository.countByUserId(userId),
            "applied", jobRepository.countByUserIdAndStatus(userId, "APPLIED"),
            "shortlisted", jobRepository.countByUserIdAndStatus(userId, "SHORTLISTED"),
            "interview", jobRepository.countByUserIdAndStatus(userId, "INTERVIEW"),
            "selected", jobRepository.countByUserIdAndStatus(userId, "SELECTED"),
            "rejected", jobRepository.countByUserIdAndStatus(userId, "REJECTED")
        );
    }

    private JobApplication findOwnedJob(Long id, Long userId) {
        return jobRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job application not found"));
    }

    private void copyRequest(JobRequest request, JobApplication job) {
        job.setCompanyName(request.getCompanyName().trim());
        job.setJobTitle(request.getJobTitle().trim());
        job.setLocation(request.getLocation());
        job.setJobType(request.getJobType());
        job.setStatus(request.getStatus() == null || request.getStatus().isBlank()
                ? "APPLIED" : request.getStatus().toUpperCase());
        job.setAppliedDate(request.getAppliedDate() == null ? LocalDate.now() : request.getAppliedDate());
        job.setJobLink(request.getJobLink());
        job.setDescription(request.getDescription());
    }
}
