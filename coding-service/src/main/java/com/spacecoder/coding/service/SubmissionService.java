//package com.spacecoder.coding.service;
//
//import java.util.List;
//
//
//import com.spacecoder.coding.dto.SubmissionRequestDTO;
//
//import com.spacecoder.coding.dto.SubmissionResponseDTO;
//import com.spacecoder.coding.entity.Submissions;
//import java.util.List;
//import java.util.Optional;
//import com.spacecoder.coding.entity.Submissions;
//public interface SubmissionService {
// 
//	
//	  public SubmissionResponseDTO saveSubmission(SubmissionRequestDTO dto);
//
//	  public  SubmissionResponseDTO getSubmission(Long submissionId);
//
//	   public List<SubmissionResponseDTO> getAllSubmissions();
//	   public void deleteSubmission(Long submissionId);
//	   
//}

package com.spacecoder.coding.service;

import java.util.List;

import com.spacecoder.coding.dto.SubmissionRequestDTO;
import com.spacecoder.coding.dto.SubmissionResponseDTO;

public interface SubmissionService {

    SubmissionResponseDTO saveSubmission(SubmissionRequestDTO dto);

    SubmissionResponseDTO getSubmission(Long submissionId, Long userId);

    List<SubmissionResponseDTO> getAllSubmissions(Long userId);

    void deleteSubmission(Long submissionId, Long userId);
}
