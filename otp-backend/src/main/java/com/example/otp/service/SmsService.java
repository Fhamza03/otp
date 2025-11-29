package com.example.otp.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders; // <-- Spring headers
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class SmsService {

    private static final String SMS_API_URL = "http://dosipa.univ-brest.fr/send-sms";
    private static final String API_KEY = "DOSITPDJF";

    public void sendOtp(String phoneNumber, String otp) {
        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("x-api-key", API_KEY);

        Map<String, String> payload = new HashMap<>();
        payload.put("to", phoneNumber);
        payload.put("message", "Votre code OTP est : " + otp);

        HttpEntity<Map<String, String>> request = new HttpEntity<>(payload, headers);
        restTemplate.postForEntity(SMS_API_URL, request, String.class);
    }
}
