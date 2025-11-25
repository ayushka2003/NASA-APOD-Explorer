package com.example.apod_backend.controller;

import com.example.apod_backend.model.ApodResponse;
import com.example.apod_backend.service.ApodService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = "*")
public class ApodController {

    private final ApodService apodService;

    public ApodController(ApodService apodService) {
        this.apodService = apodService;
    }

    @GetMapping("/{date}")
    public ApodResponse getApod(@PathVariable String date) {
        return apodService.getApodByDate(date);
    }
}
