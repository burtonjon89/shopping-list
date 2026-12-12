// Starter dinners for the meal planner. The family can edit, delete or add their own;
// these are only written once, the first time the Meals tab opens.
// Ingredient lines: "500g beef mince", "2 onions". The first number/size becomes the quantity.
export const STARTER_RECIPES = [
  { e: '🍝', n: 'Spaghetti bolognese', i: ['500g beef mince', 'Onion', 'Garlic', 'Carrot', '700g passata', 'Tomato paste', 'Spaghetti', 'Parmesan'] },
  { e: '🌮', n: 'Tacos', i: ['500g beef mince', 'Taco kit', 'Lettuce', 'Tomatoes', 'Grated cheese', 'Sour cream', 'Avocado'] },
  { e: '🍛', n: 'Butter chicken', i: ['600g chicken thighs', 'Butter chicken sauce', 'Basmati rice', 'Naan', 'Greek yoghurt', 'Coriander'] },
  { e: '🥘', n: 'Chicken curry', i: ['600g chicken thighs', 'Curry paste', 'Coconut milk', 'Onion', 'Potatoes', 'Baby spinach', 'Jasmine rice'] },
  { e: '🥢', n: 'Beef stir fry', i: ['500g stir fry beef', 'Broccoli', 'Capsicum', 'Snow peas', 'Hokkien noodles', 'Oyster sauce', 'Soy sauce', 'Garlic', 'Ginger'] },
  { e: '🍚', n: 'Fried rice', i: ['Jasmine rice', 'Eggs', 'Bacon', 'Frozen peas and corn', 'Spring onions', 'Soy sauce'] },
  { e: '🍗', n: 'Roast chicken & veg', i: ['Whole chicken', 'Potatoes', 'Pumpkin', 'Carrots', 'Broccoli', 'Gravy'] },
  { e: '🌭', n: 'Sausages & mash', i: ['Sausages', 'Potatoes', 'Butter', 'Milk', 'Frozen peas', 'Gravy', 'Onion'] },
  { e: '🍖', n: 'Chicken schnitzel & salad', i: ['Chicken schnitzels', 'Salad mix', 'Cherry tomatoes', 'Cucumber', 'Lemon', 'Oven chips'] },
  { e: '🫕', n: 'Lasagne', i: ['500g beef mince', 'Lasagne sheets', '700g passata', 'Onion', 'Garlic', 'Grated cheese', 'Milk', 'Butter', 'Plain flour', 'Salad mix'] },
  { e: '🐟', n: 'Salmon, rice & greens', i: ['Salmon fillets', 'Jasmine rice', 'Broccolini', 'Lemon', 'Soy sauce'] },
  { e: '🍕', n: 'Homemade pizza', i: ['Pizza bases', 'Pizza sauce', 'Mozzarella', 'Ham', 'Pineapple', 'Capsicum', 'Mushrooms'] },
  { e: '🥧', n: "Shepherd's pie", i: ['500g lamb mince', 'Onion', 'Carrots', 'Frozen peas', 'Potatoes', 'Butter', 'Milk', 'Gravy'] },
  { e: '🌯', n: 'Chicken wraps', i: ['Cooked chicken', 'Wraps', 'Lettuce', 'Tomatoes', 'Grated cheese', 'Mayonnaise'] },
  { e: '🍔', n: 'Burgers', i: ['Beef burgers', 'Burger buns', 'Lettuce', 'Tomatoes', 'Cheese slices', 'Beetroot', 'Tomato sauce', 'Oven chips'] },
  { e: '🧀', n: 'Pasta bake', i: ['Penne', '500g chicken mince', '700g passata', 'Baby spinach', 'Grated cheese', 'Onion'] },
  { e: '🥩', n: 'Steak & veg', i: ['Steaks', 'Potatoes', 'Green beans', 'Carrots', 'Mushrooms'] },
  { e: '🍜', n: 'Chicken noodle soup', i: ['Chicken breast', 'Chicken stock', 'Egg noodles', 'Carrots', 'Celery', 'Onion'] },
];


// Homemade, high-protein dinners (added in app v6). Phones that already have recipes get these
// once through the meta/recipes "v" number, so a recipe someone deleted from the first set stays deleted.
export const RECIPES_V = 2;
export const HOME_RECIPES = [
  { e: '🍠', n: 'Sweet potato bolognese', i: ['500g lean beef mince', 'Onion', 'Garlic', 'Carrot', 'Zucchini', '700g passata', 'Tomato paste', 'Sweet potatoes', 'Parmesan'] },
  { e: '🌿', n: 'Pesto pasta with chicken', i: ['600g chicken thighs', 'Penne', 'Basil pesto', 'Cherry tomatoes', 'Baby spinach', 'Parmesan'] },
  { e: '🥚', n: 'Eggs & smoked salmon on toast', i: ['Eggs', 'Smoked salmon', 'Sourdough', 'Avocado', 'Baby spinach', 'Lemon'] },
  { e: '🐑', n: 'Lamb rump & roast veg', i: ['Lamb rumps', 'Sweet potatoes', 'Pumpkin', 'Red onion', 'Broccolini', 'Rosemary'] },
  { e: '🥗', n: 'Rump steak & salad', i: ['Rump steak', 'Baby potatoes', 'Salad mix', 'Cherry tomatoes', 'Cucumber', 'Avocado'] },
  { e: '🫘', n: 'Lentil & chickpea curry', i: ['Red lentils', 'Tinned chickpeas', 'Light coconut milk', 'Curry paste', 'Onion', 'Baby spinach', 'Basmati rice', 'Greek yoghurt'] },
  { e: '🍱', n: 'Chicken, rice & edamame bowls', i: ['Chicken breast', 'Jasmine rice', 'Frozen edamame', 'Cucumber', 'Carrots', 'Soy sauce', 'Sesame seeds'] },
];

// Things most kitchens already have: the meal planner leaves these unticked
// when it offers a recipe's ingredients, so you only add them if you're out.
export const PANTRY = ['salt', 'pepper', 'oil', 'olive oil', 'garlic', 'soy sauce', 'plain flour', 'flour', 'sugar', 'butter', 'milk',
  'tomato paste', 'tomato sauce', 'mayonnaise', 'gravy', 'oyster sauce', 'stock', 'chicken stock', 'curry paste', 'ginger', 'eggs', 'rice',
  'jasmine rice', 'basmati rice', 'pizza sauce'];
