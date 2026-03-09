export const recipes = [
  {
    id: "tomato-basil-pasta",
    title: "Creamy Tomato Basil Pasta",
    image: "/src/assets/recipe-pasta.jpg",
    prepTime: "25 min",
    cuisine: "Italian",
    tags: ["Vegetarian", "Quick", "Budget"],
    liked: true,
    saved: false,
    servings: 4,
    calories: 420,
    description: "A rich, creamy tomato sauce tossed with perfectly al dente pasta and fresh basil. Pure comfort food at its finest.",
    ingredients: [
      "400g spaghetti", "2 cans crushed tomatoes", "1 cup heavy cream", "4 cloves garlic",
      "Fresh basil leaves", "2 tbsp olive oil", "1/2 cup parmesan", "Salt & pepper"
    ],
    instructions: [
      "Cook pasta according to package directions until al dente.",
      "Sauté minced garlic in olive oil until fragrant, about 1 minute.",
      "Add crushed tomatoes and simmer for 10 minutes.",
      "Stir in heavy cream and season with salt and pepper.",
      "Toss pasta with sauce and garnish with fresh basil and parmesan."
    ],
    substitutions: [
      { original: "Heavy cream", sub: "Coconut cream (dairy-free)", reason: "Lactose intolerance" },
      { original: "Parmesan", sub: "Nutritional yeast", reason: "Vegan preference" },
    ],
  },
  {
    id: "buddha-bowl",
    title: "Rainbow Buddha Bowl",
    image: "/src/assets/recipe-bowl.jpg",
    prepTime: "30 min",
    cuisine: "Fusion",
    tags: ["Vegan", "High Protein", "Gluten-Free"],
    liked: false,
    saved: true,
    servings: 2,
    calories: 380,
    description: "A nourishing bowl packed with roasted sweet potato, quinoa, avocado, and a creamy tahini dressing.",
    ingredients: [
      "1 cup quinoa", "1 sweet potato, cubed", "1 can chickpeas", "1 avocado",
      "1 cup purple cabbage, shredded", "2 tbsp tahini", "1 lemon, juiced", "Salt & cumin"
    ],
    instructions: [
      "Cook quinoa according to package directions.",
      "Roast sweet potato cubes at 400°F for 25 minutes.",
      "Drain and rinse chickpeas, season and roast for 15 minutes.",
      "Whisk tahini with lemon juice, salt, and water for dressing.",
      "Assemble bowls with quinoa, sweet potato, chickpeas, avocado, and cabbage. Drizzle dressing."
    ],
    substitutions: [
      { original: "Quinoa", sub: "Brown rice", reason: "Pantry availability" },
      { original: "Tahini", sub: "Peanut butter", reason: "Nut preference" },
    ],
  },
  {
    id: "lemon-herb-salmon",
    title: "Lemon Herb Glazed Salmon",
    image: "/src/assets/recipe-salmon.jpg",
    prepTime: "20 min",
    cuisine: "American",
    tags: ["High Protein", "Keto", "Quick"],
    liked: true,
    saved: true,
    servings: 2,
    calories: 480,
    description: "Perfectly seared salmon with a bright lemon-herb butter glaze, served with roasted asparagus and wild rice.",
    ingredients: [
      "2 salmon fillets", "2 tbsp butter", "2 cloves garlic", "1 lemon",
      "Fresh dill & parsley", "1 bunch asparagus", "1 cup wild rice", "Salt & pepper"
    ],
    instructions: [
      "Cook wild rice according to package directions.",
      "Season salmon fillets with salt, pepper, and lemon zest.",
      "Sear salmon skin-side down for 4 minutes, flip and cook 3 more minutes.",
      "Melt butter with garlic, lemon juice, and herbs. Drizzle over salmon.",
      "Roast asparagus at 425°F for 10 minutes. Serve alongside."
    ],
    substitutions: [
      { original: "Salmon", sub: "Cod or tofu", reason: "Budget / dietary" },
      { original: "Butter", sub: "Olive oil", reason: "Dairy-free" },
    ],
  },
  {
    id: "chicken-stirfry",
    title: "Teriyaki Chicken Stir-Fry",
    image: "/src/assets/recipe-stirfry.jpg",
    prepTime: "20 min",
    cuisine: "Asian",
    tags: ["High Protein", "Quick", "Budget"],
    liked: false,
    saved: false,
    servings: 3,
    calories: 390,
    description: "Tender chicken pieces tossed with colorful vegetables in a homemade teriyaki sauce. Ready in 20 minutes.",
    ingredients: [
      "500g chicken breast", "2 bell peppers", "1 head broccoli", "1 cup snap peas",
      "3 tbsp soy sauce", "2 tbsp honey", "1 tbsp sesame oil", "2 cloves garlic"
    ],
    instructions: [
      "Cut chicken into bite-sized pieces and season.",
      "Stir-fry chicken in sesame oil until golden, about 5 minutes.",
      "Add vegetables and stir-fry for 3 minutes.",
      "Mix soy sauce, honey, and garlic. Pour over and toss.",
      "Serve over steamed rice or noodles."
    ],
    substitutions: [
      { original: "Chicken", sub: "Tofu", reason: "Vegetarian" },
      { original: "Soy sauce", sub: "Coconut aminos", reason: "Soy allergy" },
    ],
  },
  {
    id: "mediterranean-mezze",
    title: "Mediterranean Mezze Platter",
    image: "/src/assets/recipe-mezze.jpg",
    prepTime: "35 min",
    cuisine: "Mediterranean",
    tags: ["Vegetarian", "Social", "Gluten-Free"],
    liked: false,
    saved: false,
    servings: 6,
    calories: 350,
    description: "A beautiful spread of hummus, falafel, tabbouleh, and warm pita. Perfect for sharing.",
    ingredients: [
      "2 cans chickpeas", "2 tbsp tahini", "1 lemon", "Fresh parsley & mint",
      "Cucumber", "Tomatoes", "Pita bread", "Olives & feta"
    ],
    instructions: [
      "Blend chickpeas, tahini, lemon juice, and garlic for hummus.",
      "Form remaining chickpeas into balls and bake at 375°F for 25 minutes.",
      "Dice cucumber and tomatoes, mix with parsley, mint, and lemon for tabbouleh.",
      "Warm pita bread in the oven.",
      "Arrange everything on a large platter with olives and feta."
    ],
    substitutions: [
      { original: "Pita bread", sub: "Gluten-free crackers", reason: "Celiac" },
      { original: "Feta", sub: "Vegan feta", reason: "Dairy-free" },
    ],
  },
  {
    id: "blueberry-pancakes",
    title: "Fluffy Blueberry Pancakes",
    image: "/src/assets/recipe-pancakes.jpg",
    prepTime: "15 min",
    cuisine: "American",
    tags: ["Breakfast", "Vegetarian", "Kid-Friendly"],
    liked: true,
    saved: false,
    servings: 4,
    calories: 320,
    description: "Light, fluffy pancakes bursting with fresh blueberries, drizzled with maple syrup and topped with whipped cream.",
    ingredients: [
      "2 cups flour", "2 eggs", "1.5 cups milk", "1 cup blueberries",
      "2 tbsp sugar", "1 tsp baking powder", "Butter for cooking", "Maple syrup"
    ],
    instructions: [
      "Mix flour, sugar, and baking powder in a bowl.",
      "Whisk eggs and milk together, then combine with dry ingredients.",
      "Fold in blueberries gently.",
      "Cook pancakes on a buttered griddle until bubbles form, flip once.",
      "Serve stacked with maple syrup and fresh berries."
    ],
    substitutions: [
      { original: "Flour", sub: "Oat flour", reason: "Gluten sensitivity" },
      { original: "Milk", sub: "Oat milk", reason: "Dairy-free" },
    ],
  },
];

export const pantryItems = [
  { name: "Olive Oil", category: "Oils & Vinegars", quantity: "500ml", expiry: null, staple: true },
  { name: "Spaghetti", category: "Pasta & Grains", quantity: "1 box", expiry: "2026-08-15", staple: true },
  { name: "Crushed Tomatoes", category: "Canned Goods", quantity: "2 cans", expiry: "2027-03-01", staple: true },
  { name: "Quinoa", category: "Pasta & Grains", quantity: "1 bag", expiry: "2026-12-01", staple: false },
  { name: "Chickpeas", category: "Canned Goods", quantity: "3 cans", expiry: "2027-06-01", staple: true },
  { name: "Avocados", category: "Produce", quantity: "3", expiry: "2026-03-12", staple: false },
  { name: "Lemons", category: "Produce", quantity: "4", expiry: "2026-03-14", staple: false },
  { name: "Garlic", category: "Produce", quantity: "1 head", expiry: "2026-03-20", staple: true },
  { name: "Fresh Basil", category: "Produce", quantity: "1 bunch", expiry: "2026-03-11", staple: false },
  { name: "Parmesan", category: "Dairy", quantity: "200g", expiry: "2026-04-01", staple: false },
  { name: "Eggs", category: "Dairy", quantity: "12", expiry: "2026-03-18", staple: true },
  { name: "Butter", category: "Dairy", quantity: "250g", expiry: "2026-04-10", staple: true },
  { name: "Soy Sauce", category: "Condiments", quantity: "1 bottle", expiry: null, staple: true },
  { name: "Honey", category: "Sweeteners", quantity: "1 jar", expiry: null, staple: true },
  { name: "Tahini", category: "Condiments", quantity: "1 jar", expiry: "2026-09-01", staple: false },
];

export const weeklyPlan = [
  { day: "Monday", breakfast: "Blueberry Pancakes", lunch: "Buddha Bowl", dinner: "Tomato Basil Pasta" },
  { day: "Tuesday", breakfast: "Yogurt & Granola", lunch: "Leftover Pasta", dinner: "Lemon Herb Salmon" },
  { day: "Wednesday", breakfast: "Avocado Toast", lunch: "Mediterranean Mezze", dinner: "Chicken Stir-Fry" },
  { day: "Thursday", breakfast: "Smoothie Bowl", lunch: "Leftover Stir-Fry", dinner: "Buddha Bowl" },
  { day: "Friday", breakfast: "Blueberry Pancakes", lunch: "Mezze Wrap", dinner: "Salmon & Rice" },
  { day: "Saturday", breakfast: "French Toast", lunch: "Out", dinner: "Pasta Night" },
  { day: "Sunday", breakfast: "Brunch Platter", lunch: "–", dinner: "Meal Prep" },
];

export const groceryItems = [
  { name: "Heavy Cream", category: "Dairy", qty: "1 pint", inPantry: false, price: 3.49 },
  { name: "Sweet Potato", category: "Produce", qty: "2 lbs", inPantry: false, price: 2.99 },
  { name: "Chicken Breast", category: "Meat", qty: "1.5 lbs", inPantry: false, price: 8.99 },
  { name: "Salmon Fillets", category: "Seafood", qty: "2 fillets", inPantry: false, price: 12.99 },
  { name: "Bell Peppers", category: "Produce", qty: "3", inPantry: false, price: 3.49 },
  { name: "Broccoli", category: "Produce", qty: "1 head", inPantry: false, price: 1.99 },
  { name: "Snap Peas", category: "Produce", qty: "1 bag", inPantry: false, price: 2.49 },
  { name: "Purple Cabbage", category: "Produce", qty: "1 small", inPantry: false, price: 1.99 },
  { name: "Blueberries", category: "Produce", qty: "1 pint", inPantry: false, price: 4.99 },
  { name: "Flour", category: "Baking", qty: "1 bag", inPantry: false, price: 3.29 },
  { name: "Milk", category: "Dairy", qty: "1 gallon", inPantry: false, price: 4.29 },
  { name: "Maple Syrup", category: "Condiments", qty: "1 bottle", inPantry: false, price: 6.99 },
  { name: "Wild Rice", category: "Grains", qty: "1 box", inPantry: false, price: 4.49 },
  { name: "Asparagus", category: "Produce", qty: "1 bunch", inPantry: false, price: 3.99 },
  { name: "Fresh Dill", category: "Produce", qty: "1 bunch", inPantry: false, price: 1.49 },
  { name: "Pita Bread", category: "Bakery", qty: "1 pack", inPantry: false, price: 2.99 },
  { name: "Feta Cheese", category: "Dairy", qty: "1 block", inPantry: false, price: 4.49 },
  { name: "Olives", category: "Canned Goods", qty: "1 jar", inPantry: false, price: 3.29 },
  { name: "Olive Oil", category: "Pantry", qty: "–", inPantry: true, price: 0 },
  { name: "Spaghetti", category: "Pantry", qty: "–", inPantry: true, price: 0 },
  { name: "Crushed Tomatoes", category: "Pantry", qty: "–", inPantry: true, price: 0 },
  { name: "Garlic", category: "Pantry", qty: "–", inPantry: true, price: 0 },
  { name: "Eggs", category: "Pantry", qty: "–", inPantry: true, price: 0 },
];
