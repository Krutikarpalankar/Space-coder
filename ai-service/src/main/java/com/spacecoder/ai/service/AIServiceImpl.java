
package com.spacecoder.ai.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import com.spacecoder.ai.dto.AIRequestDTO;
import com.spacecoder.ai.dto.AIResponseDTO;

@Service
public class AIServiceImpl implements AIService {

    private final Client geminiClient;

    @Value("${gemini.model}")
    private String model;

    public AIServiceImpl(Client geminiClient) {
        this.geminiClient = geminiClient;
    }

    @Override
    public AIResponseDTO processCode(AIRequestDTO request) {

        String prompt = "You are a helpful Java programming assistant.\n"
                + "The programming language is: " + request.getLanguage() + "\n"
                + "The requested action is: " + request.getAction() + "\n\n"
                + "Please help with the following code:\n"
                + request.getCode();

        GenerateContentResponse geminiResponse =
                geminiClient.models.generateContent(
                        model,
                        prompt,
                        null
                );

        AIResponseDTO response = new AIResponseDTO();
        response.setResult(geminiResponse.text());
        response.setMessage("AI response generated successfully");

        return response;
    }
}
