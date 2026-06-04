package com.fitness.ecommerce.config;

import com.fitness.ecommerce.entity.Product;
import com.fitness.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(ProductRepository productRepository) {
        return args -> {
            if (productRepository.count() == 0) {
                Product p1 = new Product();
                p1.setName("Gold Standard 100% Whey");
                p1.setDescription("Premium whey protein isolate for muscle building and recovery.");
                p1.setPrice(79.99);
                p1.setCategory("PROTEIN");
                p1.setCalories(120);
                p1.setProtein(24.0);
                p1.setCarbs(3.0);
                p1.setFats(1.5);
                p1.setImageUrl("/images/whey_protein.png");

                Product p2 = new Product();
                p2.setName("C4 Original Pre-Workout");
                p2.setDescription("Explosive energy, heightened focus, and an overwhelming urge to tackle any challenge.");
                p2.setPrice(29.99);
                p2.setCategory("PREWORKOUT");
                p2.setCalories(5);
                p2.setProtein(0.0);
                p2.setCarbs(1.0);
                p2.setFats(0.0);
                p2.setImageUrl("/images/pre_workout.png");

                Product p3 = new Product();
                p3.setName("Opti-Men Multivitamin");
                p3.setDescription("Comprehensive nutrient optimization system with 75+ active ingredients.");
                p3.setPrice(34.99);
                p3.setCategory("VITAMIN");
                p3.setCalories(0);
                p3.setProtein(0.0);
                p3.setCarbs(0.0);
                p3.setFats(0.0);
                p3.setImageUrl("/images/multivitamin.png");

                Product p4 = new Product();
                p4.setName("BCAA Energy");
                p4.setDescription("Amino acids with natural energizers for performance and endurance.");
                p4.setPrice(24.99);
                p4.setCategory("AMINO");
                p4.setCalories(0);
                p4.setProtein(5.0);
                p4.setCarbs(0.0);
                p4.setFats(0.0);
                p4.setImageUrl("/images/bcaa_energy.png");

                productRepository.save(p1);
                productRepository.save(p2);
                productRepository.save(p3);
                productRepository.save(p4);
                System.out.println("Sample products seeded into the database.");
            }
        };
    }
}
