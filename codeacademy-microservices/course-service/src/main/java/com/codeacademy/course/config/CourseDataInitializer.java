package com.codeacademy.course.config;

import com.codeacademy.course.entity.Course;
import com.codeacademy.course.entity.CourseLevel;
import com.codeacademy.course.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class CourseDataInitializer implements CommandLineRunner {

    private final CourseRepository courseRepository;

    @Override
    public void run(String... args) {
        if (courseRepository.count() == 0) {
            courseRepository.save(Course.builder()
                    .title("Full-Stack Java & Spring Boot")
                    .slug("full-stack-java-spring-boot")
                    .shortDescription("Build production REST APIs, microservices, and React frontends.")
                    .description("Master Java 21, Spring Boot, Spring Security with JWT, JPA/MySQL, and modern React integration through hands-on capstone projects.")
                    .price(new BigDecimal("4999.00"))
                    .durationWeeks(12)
                    .level(CourseLevel.INTERMEDIATE)
                    .language("Java / TypeScript")
                    .active(true)
                    .build());

            courseRepository.save(Course.builder()
                    .title("Data Structures & Algorithms in C++")
                    .slug("dsa-in-cpp")
                    .shortDescription("Problem-solving mastery for technical coding interviews.")
                    .description("Cover arrays, trees, graphs, dynamic programming, heaps, and complexity analysis with structured practice sets.")
                    .price(new BigDecimal("2999.00"))
                    .durationWeeks(8)
                    .level(CourseLevel.BEGINNER)
                    .language("C++")
                    .active(true)
                    .build());
        }
    }
}
