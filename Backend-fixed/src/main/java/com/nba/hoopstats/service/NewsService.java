package com.nba.hoopstats.service;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class NewsService {
    private final RestTemplate restTemplate;

    public NewsService(RestTemplate restTemplate){
        this.restTemplate = restTemplate;
    }

    public Object getNbaNews(){
        String url = "https://newsapi.org/v2/everything?"
        + "q=NBA" 
        + "&sortBy=relevancy"
        + "&pagesize=10"
        + "&apiKey=206524e143024bb5b413f97ecd502a3d";
        return restTemplate.getForObject(url, Object.class);
    }
}
