package com.nba.hoopstats.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nba.hoopstats.service.NewsService;

@RestController
@RequestMapping("/api/news")
@CrossOrigin(origins = "http://localhost:8081")
public class NewsController {
    
    private NewsService newsService;

    public NewsController(NewsService newsService){
        this.newsService = newsService;
    }

    @GetMapping
    public ResponseEntity<Object> getNews(){
        return ResponseEntity.ok(newsService.getNbaNews());
    }
}
