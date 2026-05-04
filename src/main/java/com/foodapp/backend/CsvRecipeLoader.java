package com.foodapp.backend;

import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore.PasswordProtection;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.foodapp.backend.entities.Recipe;
import com.foodapp.backend.entities.User;
import com.foodapp.backend.repositories.RecipeRepository;
import com.foodapp.backend.repositories.UserRepository;

@Component
public class CsvRecipeLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepository;

    //seeding logic 

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    public CsvRecipeLoader(RecipeRepository recipeRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.recipeRepository = recipeRepository;

        //seeding logic
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    //seeding logic; hardcoded in for demo purposed

    private void seedingUsers(){
if (userRepository.count() != 0){
    System.out.println("seeding complete");
    return;
}

User seedUser1 = new User();
seedUser1.setName("John Doe");
seedUser1.setEmail("john.doe@gmail.com");
seedUser1.setPassword(passwordEncoder.encode("#therealjd123*"));
userRepository.save(seedUser1);

User seedUser2 = new User();
seedUser2.setName("Jane Doe");
seedUser2.setEmail("jane.doe@outlook.com");
seedUser2.setPassword(passwordEncoder.encode("#actualjanedoe321*"));
userRepository.save(seedUser2);


User seedUser3 = new User();
seedUser3.setName("James Smith");
seedUser3.setEmail("js@gmail.com");
seedUser3.setPassword(passwordEncoder.encode("#jsIsCool101*"));
userRepository.save(seedUser3);

    }//seed

    @Override
    public void run(String... args) throws Exception {
        //seeding logic 
        seedingUsers();
        System.out.println("Users seeded.");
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