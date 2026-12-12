// Aisles in a typical big Australian supermarket walk: fresh food at the entrance,
// pantry aisles in the middle, then the fridges and freezers near the end so cold
// things go in the trolley last. Each family can reorder these in Settings.
export const AISLES = [
  { k: 'fruitveg', n: 'Fruit & Veg', e: '🥦' },
  { k: 'bakery', n: 'Bakery', e: '🥖' },
  { k: 'deli', n: 'Deli', e: '🧀' },
  { k: 'meat', n: 'Meat & Seafood', e: '🥩' },
  { k: 'pantry', n: 'Pasta, Rice & Cans', e: '🥫' },
  { k: 'world', n: 'International Foods', e: '🌏' },
  { k: 'sauces', n: 'Sauces, Oils & Spices', e: '🧂' },
  { k: 'breakfast', n: 'Breakfast & Spreads', e: '🥣' },
  { k: 'baking', n: 'Baking', e: '🧁' },
  { k: 'snacks', n: 'Snacks & Lollies', e: '🍫' },
  { k: 'drinks', n: 'Drinks', e: '🧃' },
  { k: 'health', n: 'Health & Beauty', e: '🧴' },
  { k: 'baby', n: 'Baby', e: '🍼' },
  { k: 'household', n: 'Cleaning & Household', e: '🧽' },
  { k: 'pet', n: 'Pet', e: '🐾' },
  { k: 'dairy', n: 'Dairy, Eggs & Fridge', e: '🥛' },
  { k: 'frozen', n: 'Freezer', e: '🧊' },
  { k: 'other', n: 'Other', e: '🛒' },
];
export const AISLE = Object.fromEntries(AISLES.map(a => [a.k, a]));

// Words that place an item in an aisle. Longer phrases are checked first,
// so "frozen peas" lands in the Freezer and "peanut butter" in Spreads.
const WORDS = {
  frozen: 'frozen, ice cream, icecream, ice, ice block, ice blocks, icy pole, icy poles, frozen peas, frozen veg, frozen vegetables, frozen berries, frozen chips, oven chips, fish fingers, nuggets, chicken nuggets, frozen pizza, pizza, gelato, sorbet, hash browns, dumplings, gyoza, spring rolls, party pies, sausage rolls, pies, frozen meals, peas and corn, frozen mango, frozen fruit, frozen prawns, puff pastry, shortcrust pastry, filo, waffles, edamame',
  dairy: 'milk, full cream milk, skim milk, lite milk, oat milk, almond milk, soy milk, lactose free milk, eggs, egg, butter, margarine, yoghurt, yogurt, greek yoghurt, cheese, cheddar, tasty cheese, grated cheese, mozzarella, parmesan, cream cheese, philadelphia, cottage cheese, ricotta, sour cream, cream, thickened cream, custard, dip, dips, hummus, tzatziki, juice, orange juice, apple juice, fresh pasta, gnocchi, tofu, tortellini, ravioli, pastry, cookie dough, cheese slices, cheese sticks, babybel, yoghurt pouches, kefir',
  fruitveg: 'apple, apples, banana, bananas, orange, oranges, mandarin, mandarins, lemon, lemons, lime, limes, grapes, strawberries, blueberries, raspberries, berries, watermelon, rockmelon, honeydew, melon, pear, pears, peach, peaches, nectarine, nectarines, plum, plums, apricot, apricots, cherries, mango, mangoes, pineapple, kiwi, kiwifruit, avocado, avocados, avo, avos, tomato, tomatoes, cherry tomatoes, cucumber, cucumbers, lettuce, iceberg, cos, baby spinach, spinach, rocket, salad, salad mix, coleslaw, kale, broccoli, broccolini, cauliflower, cabbage, carrot, carrots, potato, potatoes, sweet potato, pumpkin, butternut, zucchini, eggplant, capsicum, onion, onions, red onion, spring onion, spring onions, shallots, garlic, ginger, mushroom, mushrooms, corn, sweetcorn, beans, green beans, snow peas, peas, celery, asparagus, beetroot, leek, bok choy, pak choy, chilli, chillies, herbs, coriander, parsley, basil, mint, dill, rosemary, thyme, sprouts, bean sprouts, passionfruit, papaya, pawpaw, figs, dates, fruit, veg, vegetables, potatoes washed, baby cukes, snacking tomatoes, garlic bulb, choy sum, lemongrass',
  bakery: 'bread, loaf, sourdough, wholemeal bread, white bread, multigrain, rolls, bread rolls, buns, burger buns, hot dog rolls, wraps, tortillas, pita, pita bread, naan, english muffins, muffins, crumpets, bagels, croissants, croissant, raisin toast, fruit loaf, baguette, turkish bread, focaccia, garlic bread, scones, donuts, doughnuts, cake, mud cake, cupcakes, lamingtons, hot cross buns, brioche, sandwich bread',
  deli: 'ham, sliced ham, salami, prosciutto, pastrami, chorizo, cabanossi, kabana, olives, antipasto, feta, brie, camembert, haloumi, halloumi, sliced cheese, shaved ham, roast chicken, bbq chicken, barbecue chicken, cooked chicken, smoked salmon, deli, sushi, pate, sundried tomatoes, marinated, coleslaw tub, potato salad',
  meat: 'chicken, chicken breast, chicken thighs, chicken thigh, chicken wings, drumsticks, chicken drumsticks, whole chicken, mince, beef mince, pork mince, chicken mince, lamb mince, beef, steak, steaks, scotch fillet, rump, porterhouse, eye fillet, roast, lamb, lamb chops, lamb cutlets, lamb roast, leg of lamb, pork, pork chops, pork belly, ribs, sausages, snags, bacon, rissoles, burgers, beef burgers, patties, schnitzel, schnitzels, kebabs, meatballs, fish, salmon, barramundi, snapper, flathead, tuna steak, prawns, prawn, calamari, squid, mussels, seafood, fish fillets, rissole, turkey, duck, veal, corned beef, diced beef, stir fry beef, osso bucco',
  pantry: 'pasta, spaghetti, penne, fusilli, macaroni, lasagne, lasagne sheets, noodles, 2 minute noodles, instant noodles, rice, basmati, jasmine rice, brown rice, arborio, risotto rice, quinoa, couscous, lentils, chickpeas, kidney beans, black beans, baked beans, tinned tomatoes, canned tomatoes, diced tomatoes, crushed tomatoes, passata, tomato paste, tuna, tinned tuna, canned tuna, salmon tin, tinned salmon, sardines, soup, stock, chicken stock, beef stock, vegetable stock, stock cubes, gravy, gravy powder, coconut milk, coconut cream, canned corn, corn kernels, beetroot tin, tinned fruit, canned fruit, peaches tin, breadcrumbs, panko, polenta, lentil, tins, cans, tinned',
  world: 'taco, tacos, taco kit, taco shells, burrito, salsa, nachos, corn chips, enchilada, fajita, curry paste, red curry paste, green curry paste, korma, butter chicken sauce, tikka, pappadums, mango chutney, rice paper, ramen, udon, soba, rice noodles, hokkien noodles, egg noodles, kimchi, miso, nori, seaweed, sriracha, gochujang, fish sauce, oyster sauce, hoisin, sweet chilli sauce, sweet chili, soy sauce, kecap manis, sesame oil, sesame seeds, wasabi, pickled ginger, coconut, laksa, tom yum, mexican, asian, indian',
  sauces: 'tomato sauce, sauce, bbq sauce, barbecue sauce, mayonnaise, mayo, aioli, mustard, relish, chutney, pasta sauce, pesto, basil pesto, dressing, salad dressing, vinegar, balsamic, olive oil, oil, vegetable oil, canola oil, spray oil, cooking spray, salt, pepper, black pepper, spices, cumin, paprika, smoked paprika, oregano, cinnamon, turmeric, curry powder, chilli flakes, garlic powder, onion powder, mixed herbs, italian herbs, stock powder, worcestershire, tabasco, hot sauce, gravy granules, ketchup, sweet chilli, honey mustard',
  breakfast: 'cereal, weet-bix, weetbix, weet bix, oats, rolled oats, porridge, muesli, granola, cornflakes, nutri-grain, rice bubbles, coco pops, honey, jam, vegemite, peanut butter, nutella, maple syrup, golden syrup, marmalade, tea, tea bags, coffee, instant coffee, coffee beans, coffee pods, pods, milo, hot chocolate, sultanas, raisins, dried fruit, almond butter, spread, breakfast bars, up and go, uncle tobys',
  baking: 'flour, plain flour, self raising flour, self-raising flour, sugar, brown sugar, caster sugar, icing sugar, raw sugar, baking powder, bicarb, bicarb soda, baking soda, yeast, vanilla, vanilla essence, vanilla extract, cocoa, cocoa powder, choc chips, chocolate chips, cooking chocolate, sprinkles, hundreds and thousands, food colouring, cake mix, pancake mix, icing, desiccated coconut, shredded coconut, almond meal, cornflour, gelatine, jelly, jelly crystals, condensed milk, evaporated milk, golden syrup baking, cupcake cases, patty pans, glace cherries, marshmallows, slivered almonds',
  snacks: 'chips, crisps, potato chips, smiths, doritos, pringles, shapes, crackers, rice crackers, sao, jatz, vita-weat, biscuits, bikkies, cookies, tim tams, timtams, arnotts, scotch finger, chocolate, choc, chocolates, lollies, gummies, mints, gum, chewing gum, popcorn, pretzels, nuts, almonds, cashews, peanuts, mixed nuts, trail mix, muesli bars, snack bars, protein bars, rice cakes, corn thins, fruit sticks, roll ups, le snak, tiny teddies, shapes biscuits, mentos, freddo, kit kat, snack',
  drinks: 'water, sparkling water, mineral water, soft drink, softdrink, coke, coca cola, pepsi, lemonade, solo, fanta, sprite, pepsi max, coke zero, ginger beer, tonic, tonic water, soda water, cordial, juice boxes, popper, poppers, sports drink, powerade, gatorade, energy drink, iced tea, kombucha, coconut water, bottled water, fizzy drink, mineral',
  health: 'shampoo, conditioner, body wash, soap, hand wash, handwash, toothpaste, toothbrush, toothbrushes, floss, mouthwash, deodorant, razors, shaving cream, sunscreen, moisturiser, lotion, lip balm, panadol, paracetamol, nurofen, ibuprofen, vitamins, bandaids, band aids, plasters, tampons, pads, cotton buds, cotton balls, tissues, hair ties, makeup, face wash, cold and flu, antiseptic, dettol cream, hand sanitiser, sanitiser, magnesium, fish oil, multivitamin, eye drops, nasal spray',
  baby: 'nappies, nappy, nappy bags, wipes, baby wipes, formula, baby formula, baby food, pouches, baby pouches, rusks, teething rusks, baby cereal, farex, baby shampoo, baby wash, nappy cream, sudocrem, bepanthen, baby lotion, baby oil, dummies, dummy, bottles, swim nappies, pull ups, toddler milk, baby snacks, puffs, baby puffs',
  household: 'toilet paper, toilet roll, loo paper, paper towel, paper towels, tissues box, dishwashing liquid, dish soap, detergent, dishwasher tablets, dishwasher, laundry powder, laundry liquid, laundry, fabric softener, softener, stain remover, napisan, bleach, spray and wipe, surface spray, cleaner, glen 20, disinfectant, sponges, sponge, scourers, chux, cloths, gloves, rubber gloves, bin bags, garbage bags, bin liners, rubbish bags, glad wrap, cling wrap, foil, alfoil, baking paper, zip lock bags, sandwich bags, freezer bags, batteries, light globe, light bulb, candles, matches, lighter, air freshener, toilet cleaner, mop, broom, dustpan, pegs, insect spray, mortein, fly spray, serviettes, napkins, paper plates, plastic cups, straws, party supplies, birthday candles, cling film, steel wool, washing up liquid, bags',
  pet: 'dog food, cat food, pet food, kibble, dog treats, cat treats, cat litter, kitty litter, bird seed, fish food, dog biscuits, pet, dog, cat, puppy food, kitten food, dentastix, schmackos',
};

// Turn the lists into a lookup, longest phrases first.
const PHRASES = [];
for (const [k, list] of Object.entries(WORDS))
  for (const w of list.split(',').map(s => s.trim()).filter(Boolean)) PHRASES.push([w, k]);
PHRASES.sort((a, b) => b[0].length - a[0].length);

const norm = s => ' ' + s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const singular = w => w.replace(/(ies)$/, 'y').replace(/(oes)$/, 'o').replace(/([^s])s$/, '$1');

// Best-guess aisle for a typed item. Returns 'other' when nothing matches.
export function guessAisle(name) {
  const text = norm(name);
  const sing = ' ' + text.trim().split(' ').map(singular).join(' ') + ' ';
  for (const [w, k] of PHRASES) {
    const p = ' ' + w + ' ';
    if (text.includes(p) || sing.includes(' ' + w.split(' ').map(singular).join(' ') + ' ')) return k;
  }
  return 'other';
}

// "2 milk", "milk x2", "milk 2L", "3x apples" -> { name, qty }
export function parseItem(raw) {
  let s = raw.trim().replace(/\s+/g, ' '), qty = '';
  let m = s.match(/^(\d+(?:\.\d+)?\s*(?:g|kg|ml|l|pk|packs?|tins?|cans?)?)\s*(?:x|×)?\s+(.+)$/i) || s.match(/^(\d+)(?:x|×)\s*(.+)$/i);
  if (m) { qty = m[1].replace(/\s+/g, ''); s = m[2]; }
  else if ((m = s.match(/^(.+?)\s*(?:x|×)\s*(\d+)$/i))) { s = m[1]; qty = m[2]; }
  return { name: s.charAt(0).toUpperCase() + s.slice(1), qty };
}

// A stable key for "the same item" so the usuals list and aisle memory match.
export const slug = name => norm(name).trim().split(' ').map(singular).join('-').slice(0, 60) || 'item';
