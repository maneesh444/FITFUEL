package com.fitness.ecommerce.service;

import com.fitness.ecommerce.entity.DailyMeal;
import com.fitness.ecommerce.entity.MealPlan;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class DietService {

    public MealPlan generateMealPlan(Map<String, String> stats) {
        double weight = Double.parseDouble(stats.getOrDefault("weight", "70"));
        double height = Double.parseDouble(stats.getOrDefault("height", "170"));
        int age = Integer.parseInt(stats.getOrDefault("age", "25"));
        String gender = stats.getOrDefault("gender", "M");
        String activityLevel = stats.getOrDefault("activityLevel", "MODERATE");
        String goal = stats.getOrDefault("goal", "MAINTAIN");

        // Basic BMR calculation (Mifflin-St Jeor)
        double bmr = (10 * weight) + (6.25 * height) - (5 * age);
        bmr += gender.equals("M") ? 5 : -161;

        // Activity Multiplier
        double multiplier = switch (activityLevel) {
            case "SEDENTARY" -> 1.2;
            case "LIGHT" -> 1.375;
            case "MODERATE" -> 1.55;
            case "ACTIVE" -> 1.725;
            case "EXTRA_ACTIVE" -> 1.9;
            default -> 1.55;
        };

        double tdee = bmr * multiplier;

        // Goal Adjustment
        int targetCalories = (int) switch (goal) {
            case "CUT" -> tdee - 500;
            case "BULK" -> tdee + 300;
            default -> tdee;
        };

        // Macros (Roughly 30% Protein, 45% Carbs, 25% Fats)
        double targetProtein = (targetCalories * 0.30) / 4.0;
        double targetCarbs = (targetCalories * 0.45) / 4.0;
        double targetFats = (targetCalories * 0.25) / 9.0;

        MealPlan plan = new MealPlan();
        plan.setTargetCalories(targetCalories);
        plan.setTargetProtein(Math.round(targetProtein * 10.0) / 10.0);
        plan.setTargetCarbs(Math.round(targetCarbs * 10.0) / 10.0);
        plan.setTargetFats(Math.round(targetFats * 10.0) / 10.0);

        List<DailyMeal> meals = new ArrayList<>();
        String[] days = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};

        for (String day : days) {
            DailyMeal meal = new DailyMeal();
            meal.setDayOfWeek(day);
            meal.setMealPlan(plan);
            
            if (goal.equals("BULK")) {
                meal.setBreakfast("4 Scrambled Eggs, 2 slices whole wheat toast, 1 cup oats with whole milk");
                meal.setLunch("200g Chicken Breast, 1.5 cups brown rice, roasted vegetables");
                meal.setDinner("250g Salmon, sweet potato, avocado salad");
                meal.setSnacks("Gold Standard Whey Protein Shake, Handful of almonds, Banana");
            } else if (goal.equals("CUT")) {
                meal.setBreakfast("Egg white omelette with spinach, 1/2 cup black coffee");
                meal.setLunch("150g Grilled Chicken, large mixed green salad with vinaigrette");
                meal.setDinner("150g White fish (Tilapia/Cod), steamed broccoli, quinoa");
                meal.setSnacks("BCAA Energy Drink, Greek Yogurt, Apple");
            } else {
                meal.setBreakfast("3 Eggs, 1 slice toast, mixed berries");
                meal.setLunch("150g Chicken, 1 cup rice, mixed veggies");
                meal.setDinner("200g Steak, baked potato, asparagus");
                meal.setSnacks("Opti-Men Multivitamin, Protein Bar");
            }
            meals.add(meal);
        }

        plan.setDailyMeals(meals);
        return plan;
    }
}
