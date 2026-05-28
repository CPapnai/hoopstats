package com.nba.hoopstats.service;
import java.util.*;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ScoreService {
    private final RestTemplate restTemplate;
    private String apiKey = "cf69fbab-044a-4483-adac-261e8cc5b8f6"; 
    private final String url = "https://api.balldontlie.io/v1/games";

    public ScoreService(RestTemplate restTemplate){
        this.restTemplate = restTemplate;
    }

    public List<Map<String, Object>> getScore(){
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", apiKey);

        HttpEntity<String> entity = new HttpEntity<>(headers);

        String today = java.time.LocalDate.now().toString();
        //String today = "2024-04-14";        //testing date
        String finalUrl = url + "?dates[]=" + today;

        // navigate the JSON response
        ResponseEntity<Map> response = restTemplate.exchange(finalUrl, HttpMethod.GET, entity, Map.class);

        Map<String, Object> body = response.getBody();
        
        // API wraps the scorecard list in a data field
        if (body != null && body.containsKey("data")) {
            return (List<Map<String, Object>>) body.get("data");
        }

        return List.of(); // empty list if no games found
    }
}
