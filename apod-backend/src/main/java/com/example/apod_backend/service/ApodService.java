package com.example.apod_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;

import com.example.apod_backend.model.ApodResponse;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@Service
public class ApodService {

    @Value("${nasa.api.key}")
    private String apiKey;

    @Value("${nasa.api.url}")
    private String apiUrl;

    // Cache for storing previous NASA results
    private Map<String, ApodResponse> cache = new HashMap<>();

    public ApodResponse getApodByDate(String date) {

        // If date is empty → use today's date
        if (date == null || date.isEmpty()) {
            date = LocalDate.now().toString();
        }

        // If data already cached → return cached value
        if (cache.containsKey(date)) {
            return cache.get(date);
        }

        RestTemplate rest = new RestTemplate();
        String url = apiUrl + "?api_key=" + apiKey + "&date=" + date;

        try {
            ApodResponse response = rest.getForObject(url, ApodResponse.class);

            // Clear cache if too big
            if (cache.size() > 50) {
                cache.clear();
            }

            cache.put(date, response);
            return response;

        } catch (HttpClientErrorException.TooManyRequests e) {
            // NASA 429 rate limit EXCEEDED
            ApodResponse error = new ApodResponse();
            error.setTitle("Rate Limit Exceeded");
            error.setExplanation("NASA API limit reached. Try again after some time.");
            error.setUrl(""); // no image
            return error;

        } catch (Exception e) {
            // For all other errors
            ApodResponse error = new ApodResponse();
            error.setTitle("Error Fetching Data");
            error.setExplanation("Something went wrong: " + e.getMessage());
            error.setUrl("");
            return error;
        }
    }
}
