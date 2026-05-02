package com.foodapp.backend;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.repositories.RecipeRepository;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;

@Component
public class CsvRecipeLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepository;

    public CsvRecipeLoader(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        ClassPathResource resource = new ClassPathResource("Multi_Cuisine_Recipe_Dataset.csv");

        try (
                Reader reader = new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8);
                CSVParser csvParser = CSVFormat.DEFAULT
                        .withFirstRecordAsHeader()
                        .withTrim()
                        .parse(reader)) {
            for (CSVRecord record : csvParser) {
                Recipe recipe = new Recipe();
                recipe.setName(record.get("name"));
                recipe.setArea(record.get("area"));
                recipe.setCategory(record.get("category"));
                recipe.setIngredients(record.get("ingredients"));
                recipe.setSteps(record.get("steps"));

                if (!recipeRepository.existsByName(recipe.getName())) {
                    recipeRepository.save(recipe);
                }
            }
        }

    }

}
