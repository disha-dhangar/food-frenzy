// recipes.js - 12 sample recipes used while the backend isn't connected
// to add or change a recipe, just edit the array below (recipeId just needs to be unique)
// to swap in real data, open recipeService.js and replace the function bodies there - don't touch this file

// each recipe needs these fields:
//   recipeId, title, description, category, cuisine - all stored in the DB
//   dietaryTags (array), prepTimeMinutes, cookTimeMinutes, servings, difficulty - also in DB
//   ingredients: array of { ingredientId, quantity, unit, name } - separate DB table
//   instructions: array of strings, one per step
//   cardColor: hex color for the placeholder image div - frontend only, not in the DB

export const MOCK_RECIPES = [
  // recipe 1
  {
    recipeId: "rec-001",
    title: "Classic Margherita Pizza",
    description: "A simple Neapolitan-style pizza with fresh mozzarella and basil.",
    category: "Dinner",
    cuisine: "Italian",
    dietaryTags: ["vegetarian"],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: "Easy",
    cardColor: "#e07b54",
    ingredients: [
      { ingredientId: "ing-001", quantity: 2,   unit: "cups",    name: "all-purpose flour" },
      { ingredientId: "ing-002", quantity: 1,   unit: "cup",     name: "crushed tomatoes" },
      { ingredientId: "ing-003", quantity: 200, unit: "g",       name: "fresh mozzarella" },
      { ingredientId: "ing-004", quantity: 1,   unit: "handful", name: "fresh basil leaves" },
      { ingredientId: "ing-005", quantity: 2,   unit: "tbsp",    name: "olive oil" },
    ],
    instructions: [
      "Preheat oven to 475°F (245°C).",
      "Stretch dough on a floured surface to a 12-inch round.",
      "Spread crushed tomatoes evenly, leaving a 1-inch border.",
      "Tear mozzarella and distribute across the pizza.",
      "Bake 12–15 minutes until crust is golden and cheese is bubbly.",
      "Top with fresh basil and a drizzle of olive oil before serving.",
    ],
  },

  // recipe 2
  {
    recipeId: "rec-002",
    title: "Chicken Tacos",
    description: "Quick and flavorful chicken tacos with fresh toppings.",
    category: "Dinner",
    cuisine: "Mexican",
    dietaryTags: ["gluten-free"],
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    cardColor: "#c07430",
    ingredients: [
      { ingredientId: "ing-006", quantity: 500, unit: "g",      name: "chicken breast" },
      { ingredientId: "ing-007", quantity: 8,   unit: "pieces", name: "corn tortillas" },
      { ingredientId: "ing-008", quantity: 1,   unit: "cup",    name: "shredded cabbage" },
      { ingredientId: "ing-009", quantity: 2,   unit: "tbsp",   name: "taco seasoning" },
      { ingredientId: "ing-010", quantity: 1,   unit: "cup",    name: "salsa" },
    ],
    instructions: [
      "Season chicken with taco seasoning.",
      "Cook chicken in a pan over medium heat, about 8 minutes per side.",
      "Slice chicken and serve in warm tortillas.",
      "Top with cabbage, salsa, and any other desired toppings.",
    ],
  },

  // recipe 3
  {
    recipeId: "rec-003",
    title: "Miso Soup",
    description: "A comforting Japanese soup with tofu, seaweed, and green onions.",
    category: "Lunch",
    cuisine: "Japanese",
    dietaryTags: ["vegan", "gluten-free"],
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: "Easy",
    cardColor: "#6b8f6b",
    ingredients: [
      { ingredientId: "ing-011", quantity: 4,   unit: "cups",   name: "water" },
      { ingredientId: "ing-012", quantity: 3,   unit: "tbsp",   name: "white miso paste" },
      { ingredientId: "ing-013", quantity: 150, unit: "g",      name: "firm tofu, cubed" },
      { ingredientId: "ing-014", quantity: 2,   unit: "tbsp",   name: "dried wakame seaweed" },
      { ingredientId: "ing-015", quantity: 2,   unit: "stalks", name: "green onions, sliced" },
    ],
    instructions: [
      "Bring water to a gentle simmer (do not boil).",
      "Soak wakame in a small bowl of cold water for 5 minutes, then drain.",
      "Whisk miso paste into the warm water until dissolved.",
      "Add tofu and wakame; simmer 2 minutes.",
      "Serve topped with green onions.",
    ],
  },

  // recipe 4
  {
    recipeId: "rec-004",
    title: "Butter Chicken",
    description: "A rich and creamy Indian chicken curry that everyone loves.",
    category: "Dinner",
    cuisine: "Indian",
    dietaryTags: ["gluten-free"],
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: "Medium",
    cardColor: "#d4813a",
    ingredients: [
      { ingredientId: "ing-016", quantity: 600, unit: "g",    name: "chicken thighs, cubed" },
      { ingredientId: "ing-017", quantity: 1,   unit: "cup",  name: "plain yogurt" },
      { ingredientId: "ing-018", quantity: 400, unit: "g",    name: "canned crushed tomatoes" },
      { ingredientId: "ing-019", quantity: 1,   unit: "cup",  name: "heavy cream" },
      { ingredientId: "ing-020", quantity: 2,   unit: "tbsp", name: "butter" },
      { ingredientId: "ing-021", quantity: 2,   unit: "tbsp", name: "garam masala" },
    ],
    instructions: [
      "Marinate chicken in yogurt and half the garam masala for at least 30 minutes.",
      "Cook chicken in butter over medium-high heat until browned, about 8 minutes.",
      "Add tomatoes and remaining spices; simmer 15 minutes.",
      "Stir in heavy cream and simmer another 10 minutes until sauce thickens.",
      "Serve with rice or naan.",
    ],
  },

  // recipe 5
  {
    recipeId: "rec-005",
    title: "Avocado Toast",
    description: "Simple, creamy avocado on toasted bread — a great quick breakfast.",
    category: "Breakfast",
    cuisine: "American",
    dietaryTags: ["vegan", "vegetarian"],
    prepTimeMinutes: 5,
    cookTimeMinutes: 5,
    servings: 2,
    difficulty: "Easy",
    cardColor: "#7aa65e",
    ingredients: [
      { ingredientId: "ing-022", quantity: 2,   unit: "slices", name: "thick-cut bread" },
      { ingredientId: "ing-023", quantity: 1,   unit: "large",  name: "ripe avocado" },
      { ingredientId: "ing-024", quantity: 0.5, unit: "tsp",    name: "red pepper flakes" },
      { ingredientId: "ing-025", quantity: 1,   unit: "tbsp",   name: "lemon juice" },
      { ingredientId: "ing-026", quantity: 1,   unit: "pinch",  name: "salt and pepper" },
    ],
    instructions: [
      "Toast the bread until golden and crisp.",
      "Mash avocado with lemon juice, salt, and pepper.",
      "Spread avocado on toast.",
      "Top with red pepper flakes and any other toppings you like.",
    ],
  },

  // recipe 6
  {
    recipeId: "rec-006",
    title: "Chocolate Chip Cookies",
    description: "Classic chewy chocolate chip cookies that are hard to resist.",
    category: "Dessert",
    cuisine: "American",
    dietaryTags: ["vegetarian"],
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 24,
    difficulty: "Easy",
    cardColor: "#8b5e3c",
    ingredients: [
      { ingredientId: "ing-027", quantity: 2.25, unit: "cups",  name: "all-purpose flour" },
      { ingredientId: "ing-028", quantity: 1,    unit: "tsp",   name: "baking soda" },
      { ingredientId: "ing-029", quantity: 1,    unit: "cup",   name: "butter, softened" },
      { ingredientId: "ing-030", quantity: 0.75, unit: "cup",   name: "brown sugar" },
      { ingredientId: "ing-031", quantity: 2,    unit: "large", name: "eggs" },
      { ingredientId: "ing-032", quantity: 2,    unit: "cups",  name: "chocolate chips" },
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "Cream butter and sugar until fluffy. Beat in eggs.",
      "Mix in flour and baking soda until just combined.",
      "Stir in chocolate chips.",
      "Drop spoonfuls onto baking sheets and bake 9–11 minutes until golden.",
    ],
  },

  // recipe 7
  {
    recipeId: "rec-007",
    title: "Caesar Salad",
    description: "Crisp romaine with creamy Caesar dressing and crunchy croutons.",
    category: "Lunch",
    cuisine: "American",
    dietaryTags: ["vegetarian"],
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: "Easy",
    cardColor: "#a0b87a",
    ingredients: [
      { ingredientId: "ing-033", quantity: 1,   unit: "large", name: "romaine lettuce, chopped" },
      { ingredientId: "ing-034", quantity: 0.5, unit: "cup",   name: "Caesar dressing" },
      { ingredientId: "ing-035", quantity: 0.5, unit: "cup",   name: "parmesan, shaved" },
      { ingredientId: "ing-036", quantity: 1,   unit: "cup",   name: "croutons" },
    ],
    instructions: [
      "Wash and chop romaine into bite-sized pieces.",
      "Toss with Caesar dressing until well coated.",
      "Top with parmesan and croutons.",
      "Serve immediately.",
    ],
  },

  // recipe 8
  {
    recipeId: "rec-008",
    title: "Pad Thai",
    description: "A classic Thai noodle dish with shrimp, eggs, and peanuts.",
    category: "Dinner",
    cuisine: "Japanese",
    dietaryTags: ["gluten-free"],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: "Medium",
    cardColor: "#c9853d",
    ingredients: [
      { ingredientId: "ing-037", quantity: 200,  unit: "g",      name: "rice noodles" },
      { ingredientId: "ing-038", quantity: 200,  unit: "g",      name: "shrimp, peeled" },
      { ingredientId: "ing-039", quantity: 2,    unit: "large",  name: "eggs" },
      { ingredientId: "ing-040", quantity: 3,    unit: "tbsp",   name: "pad thai sauce" },
      { ingredientId: "ing-041", quantity: 0.25, unit: "cup",    name: "peanuts, crushed" },
      { ingredientId: "ing-042", quantity: 2,    unit: "stalks", name: "green onions" },
    ],
    instructions: [
      "Soak rice noodles in warm water 20 minutes; drain.",
      "Stir-fry shrimp in a hot wok 2 minutes. Push to side.",
      "Scramble eggs in the wok.",
      "Add noodles and sauce; toss everything together over high heat.",
      "Serve topped with peanuts and green onions.",
    ],
  },

  // recipe 9
  {
    recipeId: "rec-009",
    title: "Shakshuka",
    description: "Poached eggs in a spiced tomato and pepper sauce — great for brunch.",
    category: "Breakfast",
    cuisine: "Mediterranean",
    dietaryTags: ["vegetarian", "gluten-free"],
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 3,
    difficulty: "Easy",
    cardColor: "#cc5c3e",
    ingredients: [
      { ingredientId: "ing-043", quantity: 400, unit: "g",      name: "canned diced tomatoes" },
      { ingredientId: "ing-044", quantity: 1,   unit: "large",  name: "red bell pepper, diced" },
      { ingredientId: "ing-045", quantity: 1,   unit: "medium", name: "onion, diced" },
      { ingredientId: "ing-046", quantity: 5,   unit: "large",  name: "eggs" },
      { ingredientId: "ing-047", quantity: 1,   unit: "tsp",    name: "cumin" },
      { ingredientId: "ing-048", quantity: 1,   unit: "tsp",    name: "smoked paprika" },
    ],
    instructions: [
      "Sauté onion and pepper in olive oil until soft, about 8 minutes.",
      "Add tomatoes, cumin, and paprika; simmer 10 minutes.",
      "Make wells in the sauce and crack in the eggs.",
      "Cover and cook 5–8 minutes until whites are set.",
      "Serve straight from the pan with crusty bread.",
    ],
  },

  // recipe 10
  {
    recipeId: "rec-010",
    title: "Blueberry Pancakes",
    description: "Fluffy pancakes loaded with fresh blueberries for a perfect morning.",
    category: "Breakfast",
    cuisine: "American",
    dietaryTags: ["vegetarian"],
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    cardColor: "#6a6db5",
    ingredients: [
      { ingredientId: "ing-049", quantity: 1.5, unit: "cups",  name: "all-purpose flour" },
      { ingredientId: "ing-050", quantity: 1,   unit: "tbsp",  name: "baking powder" },
      { ingredientId: "ing-051", quantity: 1,   unit: "cup",   name: "milk" },
      { ingredientId: "ing-052", quantity: 1,   unit: "large", name: "egg" },
      { ingredientId: "ing-053", quantity: 1,   unit: "cup",   name: "fresh blueberries" },
      { ingredientId: "ing-054", quantity: 2,   unit: "tbsp",  name: "butter, melted" },
    ],
    instructions: [
      "Whisk flour, baking powder, and a pinch of salt together.",
      "In another bowl, mix milk, egg, and melted butter.",
      "Combine wet and dry ingredients until just mixed (lumps are fine).",
      "Fold in blueberries.",
      "Cook on a greased griddle over medium heat, flipping once bubbles form.",
    ],
  },

  // recipe 11
  {
    recipeId: "rec-011",
    title: "Veggie Stir Fry",
    description: "Colorful vegetables tossed in a savory soy-ginger sauce.",
    category: "Dinner",
    cuisine: "Japanese",
    dietaryTags: ["vegan", "vegetarian"],
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 3,
    difficulty: "Easy",
    cardColor: "#5c9e6e",
    ingredients: [
      { ingredientId: "ing-055", quantity: 2, unit: "cups",   name: "broccoli florets" },
      { ingredientId: "ing-056", quantity: 1, unit: "large",  name: "carrot, sliced" },
      { ingredientId: "ing-057", quantity: 1, unit: "cup",    name: "snap peas" },
      { ingredientId: "ing-058", quantity: 3, unit: "tbsp",   name: "soy sauce" },
      { ingredientId: "ing-059", quantity: 1, unit: "tsp",    name: "fresh ginger, grated" },
      { ingredientId: "ing-060", quantity: 2, unit: "cloves", name: "garlic, minced" },
    ],
    instructions: [
      "Mix soy sauce, ginger, and garlic for the sauce.",
      "Heat oil in a wok or large pan over high heat.",
      "Add carrots first; stir fry 3 minutes.",
      "Add broccoli and snap peas; stir fry another 4 minutes.",
      "Pour sauce over vegetables and toss to coat.",
      "Serve over rice.",
    ],
  },

  // recipe 12
  {
    recipeId: "rec-012",
    title: "BBQ Pulled Pork",
    description: "Slow-cooked pork shoulder with smoky barbecue sauce — perfect for sandwiches.",
    category: "Lunch",
    cuisine: "American",
    dietaryTags: [],
    prepTimeMinutes: 15,
    cookTimeMinutes: 240,
    servings: 8,
    difficulty: "Medium",
    cardColor: "#9e4a2a",
    ingredients: [
      { ingredientId: "ing-061", quantity: 1.5, unit: "kg",   name: "pork shoulder" },
      { ingredientId: "ing-062", quantity: 1,   unit: "cup",  name: "BBQ sauce" },
      { ingredientId: "ing-063", quantity: 2,   unit: "tbsp", name: "brown sugar" },
      { ingredientId: "ing-064", quantity: 1,   unit: "tbsp", name: "smoked paprika" },
      { ingredientId: "ing-065", quantity: 1,   unit: "tsp",  name: "garlic powder" },
    ],
    instructions: [
      "Rub pork with sugar, paprika, garlic powder, salt, and pepper.",
      "Place in slow cooker with 1/2 cup water. Cook on low 8 hours or high 4 hours.",
      "Remove pork and shred with two forks.",
      "Mix shredded pork with BBQ sauce.",
      "Serve on buns with coleslaw.",
    ],
  },
];
