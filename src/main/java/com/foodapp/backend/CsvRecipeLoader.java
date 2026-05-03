package com.foodapp.backend;

import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.repositories.RecipeRepository;

@Component
public class CsvRecipeLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepository;

    public CsvRecipeLoader(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (recipeRepository.count() > 0) {
            System.out.println("Recipes already loaded. Skipping CSV import.");
            return;
        }

        ClassPathResource resource = new ClassPathResource("Multi_Cuisine_Recipe_Dataset.csv");

        try (
            Reader reader = new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8);
            CSVParser csvParser = CSVFormat.DEFAULT
                    .withFirstRecordAsHeader()
                    .withTrim()
                    .parse(reader)
        ) {
            for (CSVRecord record : csvParser) {
                Recipe recipe = new Recipe();
                recipe.setName(record.get("name"));
                recipe.setArea(record.get("area"));
                recipe.setCategory(record.get("category"));
                recipe.setIngredients(record.get("ingredients"));
                recipe.setSteps(record.get("steps"));

                recipeRepository.save(recipe);
            }
        }

        ClassPathResource resource2 = new ClassPathResource("recipes.csv");

        try (
                Reader reader = new InputStreamReader(resource2.getInputStream(), StandardCharsets.UTF_8);
                CSVParser csvParser = CSVFormat.DEFAULT
                        .withFirstRecordAsHeader()
                        .withTrim()
                        .parse(reader)
        ) {
            for (CSVRecord record : csvParser) {
                Recipe recipe = new Recipe();

                recipe.setName(record.get("Name"));
                recipe.setArea("Unknown"); // recipes.csv does not have an area column
                recipe.setCategory(record.get("RecipeCategory"));
                recipe.setIngredients(record.get("RecipeIngredientParts"));
                recipe.setSteps(record.get("RecipeInstructions"));

                recipeRepository.save(recipe);
            }
        }

        System.out.println("CSV recipes loaded successfully.");
    }
}