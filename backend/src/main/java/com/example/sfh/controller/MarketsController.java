package com.example.sfh.controller;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/markets")
@CrossOrigin(origins = "*")
public class MarketsController {

    @GetMapping
    public List<Map<String,Object>> getMarkets() {
        return List.of(
                Map.of("name","Bitcoin (BTC)","price","₹5,500,000","change",2.3),
                Map.of("name","Ethereum (ETH)","price","₹290,000","change",-1.4),
                Map.of("name","Sensex","price","72,000","change",0.8),
                Map.of("name","Nifty","price","21,800","change",0.6)
        );
    }
}
