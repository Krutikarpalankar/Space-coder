
package com.spacecoder.coding.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SubmissionRequestDTO {

//    @NotNull(message = "Submission ID is required")
//    private Long submissionId;

    @NotNull(message = "Problem ID is required")
    private Long probId;

    // Set automatically by SubmissionController using JWT
    private Long userId;

    @NotBlank(message = "Source code is required")
    private String sourceCode;

    @NotBlank(message = "Programming language is required")
    private String language;
}

