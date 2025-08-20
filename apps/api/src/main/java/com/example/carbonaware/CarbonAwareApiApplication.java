package com.example.carbonaware;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableCaching
@EnableScheduling
public class CarbonAwareApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(CarbonAwareApiApplication.class, args);
    }
}
