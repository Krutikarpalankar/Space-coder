package com.spacecoder.ai.service;

import com.spacecoder.ai.dto.AIRequestDTO;
import com.spacecoder.ai.dto.AIResponseDTO;

public interface AIService {

    AIResponseDTO processCode(AIRequestDTO request);

}