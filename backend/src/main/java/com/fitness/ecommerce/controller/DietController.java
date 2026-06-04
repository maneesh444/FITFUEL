package com.fitness.ecommerce.controller;

import com.fitness.ecommerce.entity.MealPlan;
import com.fitness.ecommerce.service.DietService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/diet")
public class DietController {

    @Autowired
    private DietService dietService;

    @PostMapping("/generate")
    public MealPlan generateMealPlan(@RequestBody Map<String, String> stats) {
        return dietService.generateMealPlan(stats);
    }
}
