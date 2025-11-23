package com.example.sfh.controller;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/news")
@CrossOrigin(origins = "*")
public class NewsController {

    @GetMapping
    public Map<String,Object> getNews() {
        var articles = List.of(
                Map.of("title","Global markets rally on growth hopes","description","Stocks rose across the globe as investors priced in stronger-than-expected data.","url","https://example.com/article1","image","https://via.placeholder.com/600x320"),
                Map.of("title","Tech earnings beat estimates","description","Major tech companies reported earnings above forecasts, boosting investor sentiment.","url","https://example.com/article2","image","https://via.placeholder.com/600x320"),
                Map.of("title","Oil prices steady as demand recovers","description","Oil markets steadied after data showed a recovery in demand from key economies.","url","https://example.com/article3","image","https://via.placeholder.com/600x320")
        );
        return Map.of("status","ok","totalResults",articles.size(),"articles",articles);
    }
}
