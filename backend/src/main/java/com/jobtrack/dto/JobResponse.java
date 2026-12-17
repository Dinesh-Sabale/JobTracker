package com.jobtrack.dto;

import com.jobtrack.entity.JobApplication;
import java.time.LocalDate;

public record JobResponse(Long id, String companyName, String jobTitle, String location,
                          String jobType, String status, LocalDate appliedDate,
                          String jobLink, String description) {
    public static JobResponse from(JobApplication job) {
        return new JobResponse(job.getId(), job.getCompanyName(), job.getJobTitle(),
                job.getLocation(), job.getJobType(), job.getStatus(), job.getAppliedDate(),
                job.getJobLink(), job.getDescription());
    }
}
