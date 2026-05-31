-- Sample recipes seed data

-- Helper function to get ID by slug
WITH recipe_data AS (
  INSERT INTO recipes (title, slug, description, instructions, prep_time_minutes, cook_time_minutes, servings, difficulty_level, featured, rating_avg, rating_count)
  VALUES
    ('Pasta Carbonara', 'pasta-carbonara', 'Classic Italian pasta with creamy egg sauce', 'Cook pasta. Fry bacon. Mix eggs and cheese. Combine all with pasta water.', 10, 20, 4, 'Easy', true, 4.8, 245),
    ('Margherita Pizza', 'margherita-pizza', 'Simple pizza with tomato, mozzarella, and basil', 'Prepare dough. Spread sauce. Top with cheese and basil. Bake at 500F for 12 minutes.', 30, 15, 2, 'Medium', true, 4.7, 189),
    ('Sushi Roll Platter', 'sushi-roll-platter', 'Assorted sushi rolls with fresh ingredients', 'Cook rice. Prepare nori sheets. Roll with cucumber, avocado, and salmon. Slice and serve.', 45, 30, 4, 'Hard', true, 4.9, 412),
    ('Beef Tacos', 'beef-tacos', 'Seasoned ground beef in corn tortillas', 'Brown beef with spices. Warm tortillas. Assemble with toppings.', 15, 10, 4, 'Easy', true, 4.6, 178),
    ('Thai Green Curry', 'thai-green-curry', 'Spicy coconut curry with vegetables and chicken', 'Sauté curry paste. Add coconut milk and vegetables. Simmer with chicken. Serve with rice.', 15, 25, 4, 'Medium', true, 4.8, 267),
    ('French Onion Soup', 'french-onion-soup', 'Classic soup with caramelized onions and melted cheese', 'Caramelize onions. Add broth. Simmer. Top with bread and cheese. Broil until golden.', 20, 45, 4, 'Medium', false, 4.7, 134),
    ('Vegetable Stir Fry', 'vegetable-stir-fry', 'Quick and healthy vegetable medley', 'Chop vegetables. Heat wok. Stir fry with sauce. Serve over rice.', 15, 10, 2, 'Easy', false, 4.5, 98),
    ('Chicken Tikka Masala', 'chicken-tikka-masala', 'Creamy Indian curry with marinated chicken', 'Marinate chicken. Grill. Make tomato cream sauce. Combine and simmer.', 30, 35, 4, 'Medium', true, 4.9, 356),
    ('Tacos Al Pastor', 'tacos-al-pastor', 'Mexican street tacos with marinated pork', 'Marinate pork in achiote and spices. Grill on vertical spit style. Serve in tortillas.', 20, 30, 4, 'Hard', false, 4.8, 201),
    ('Moussaka', 'moussaka', 'Greek layered eggplant and meat sauce', 'Layer eggplant and meat sauce. Top with bechamel. Bake until golden.', 45, 50, 6, 'Hard', false, 4.7, 145),
    ('Pad Thai', 'pad-thai', 'Thai noodle dish with shrimp and tofu', 'Soak noodles. Stir fry with vegetables and protein. Toss with sauce.', 20, 10, 4, 'Easy', true, 4.8, 289),
    ('Risotto Al Tartufo', 'risotto-al-tartufo', 'Creamy Italian rice with truffle', 'Toast rice. Add broth gradually. Stir constantly. Finish with truffle and butter.', 15, 30, 4, 'Hard', false, 4.9, 78),
    ('Pho Bo', 'pho-bo', 'Vietnamese beef noodle soup', 'Simmer beef broth with aromatics. Cook noodles. Assemble in bowls. Serve with broth.', 30, 120, 4, 'Medium', true, 4.8, 267),
    ('Enchiladas Verdes', 'enchiladas-verdes', 'Mexican rolled tortillas with green salsa', 'Prepare sauce. Fill tortillas with chicken. Roll and place in dish. Cover with sauce. Bake.', 20, 25, 4, 'Medium', false, 4.6, 112),
    ('Shakshuka', 'shakshuka', 'Middle Eastern eggs in tomato sauce', 'Simmer tomato sauce with spices. Crack eggs into sauce. Cover and cook until set.', 15, 15, 2, 'Easy', false, 4.7, 189),
    ('Falafel Wrap', 'falafel-wrap', 'Crispy chickpea fritters in flatbread', 'Make falafel mixture. Deep fry. Assemble in wrap with vegetables and tahini sauce.', 20, 15, 2, 'Easy', false, 4.5, 94),
    ('Paella Valenciana', 'paella-valenciana', 'Spanish rice dish with seafood and saffron', 'Toast rice. Cook in paella pan with broth, seafood, and saffron. Let rice crust form.', 30, 40, 6, 'Hard', true, 4.9, 234),
    ('Bouillabaisse', 'bouillabaisse', 'French seafood stew from Provence', 'Prepare fish stock. Cook various fish. Serve with rouille and croutons.', 40, 30, 4, 'Hard', false, 4.8, 67),
    ('Kimchi Jjigae', 'kimchi-jjigae', 'Korean spicy kimchi stew', 'Sauté kimchi. Add broth and tofu. Simmer. Serve with rice.', 10, 15, 4, 'Easy', false, 4.6, 123),
    ('Satay Skewers', 'satay-skewers', 'Indonesian peanut sauce skewers', 'Thread meat on skewers. Grill. Serve with peanut sauce.', 30, 10, 4, 'Easy', false, 4.7, 156),
    ('Ceviche', 'ceviche', 'Peruvian raw fish marinated in citrus', 'Cut fish into cubes. Marinate in lime juice and spices. Serve chilled.', 20, 120, 4, 'Medium', true, 4.8, 198),
    ('Goulash', 'goulash', 'Hungarian beef stew with paprika', 'Brown beef. Sauté onions and garlic. Add paprika, broth, and vegetables. Simmer until tender.', 20, 90, 6, 'Easy', false, 4.6, 145),
    ('Tempura', 'tempura', 'Japanese light and crispy fried vegetables', 'Make light batter. Dip vegetables and shrimp. Deep fry until golden. Serve with dipping sauce.', 15, 10, 4, 'Medium', false, 4.7, 108),
    ('Ratatouille', 'ratatouille', 'French vegetable medley', 'Slice vegetables. Layer in baking dish. Drizzle with olive oil. Bake at 400F for 45 minutes.', 20, 45, 4, 'Medium', false, 4.5, 87),
    ('Biryani', 'biryani', 'Indian spiced rice and meat dish', 'Layer rice and marinated meat. Simmer covered until rice is cooked and flavors meld.', 40, 45, 6, 'Hard', true, 4.8, 212),
    ('Ramen', 'ramen', 'Japanese noodle soup', 'Make or buy broth. Cook noodles. Add toppings. Serve in bowls.', 30, 20, 2, 'Medium', true, 4.7, 267),
    ('Coq au Vin', 'coq-au-vin', 'French braised chicken in wine', 'Brown chicken and pancetta. Add vegetables and wine. Braise until tender.', 30, 60, 4, 'Hard', false, 4.8, 98),
    ('Tabbouleh', 'tabbouleh', 'Lebanese herb salad with bulgur', 'Soak bulgur. Mix with fresh herbs, lemon, and olive oil. Chill and serve.', 20, 15, 4, 'Easy', false, 4.6, 76),
    ('Burrito Bowl', 'burrito-bowl', 'Mexican deconstructed burrito', 'Layer rice, beans, meat, and toppings. Serve with salsa and sour cream.', 15, 15, 1, 'Easy', false, 4.5, 145),
    ('Gazpacho', 'gazpacho', 'Spanish chilled tomato soup', 'Blend tomatoes and vegetables. Season with vinegar and olive oil. Chill and serve.', 20, 10, 4, 'Easy', false, 4.4, 54),
    ('Schnitzel', 'schnitzel', 'German breaded and fried meat cutlet', 'Pound meat thin. Coat in breadcrumbs. Fry until golden. Serve with lemon.', 15, 10, 4, 'Easy', false, 4.6, 112),
    ('Souvlaki', 'souvlaki', 'Greek grilled meat skewers', 'Marinate meat in herbs and olive oil. Thread on skewers. Grill until charred.', 30, 10, 4, 'Easy', false, 4.7, 98),
    ('Tom Yum Soup', 'tom-yum-soup', 'Thai spicy and sour soup', 'Simmer broth with aromatics and spices. Add seafood or meat. Finish with lime and chili.', 15, 15, 4, 'Easy', false, 4.7, 187),
    ('Lasagna', 'lasagna', 'Italian layered pasta dish', 'Brown meat for sauce. Layer pasta, sauce, and cheese. Bake at 375F for 45 minutes.', 30, 60, 8, 'Medium', true, 4.8, 289),
    ('Tandoori Chicken', 'tandoori-chicken', 'Indian marinated roasted chicken', 'Marinate chicken in yogurt and spices. Roast at high temperature until charred.', 30, 30, 4, 'Medium', false, 4.7, 156),
    ('Empanadas', 'empanadas', 'Latin American filled pastry', 'Make dough. Fill with meat or vegetables. Fold and seal. Bake or fry.', 40, 25, 12, 'Medium', false, 4.6, 134),
    ('Seabass en Papillote', 'seabass-en-papillote', 'French fish cooked in parchment', 'Place fish and vegetables on parchment. Seal and bake at 400F for 12 minutes.', 15, 12, 2, 'Medium', false, 4.8, 67),
    ('Gumbo', 'gumbo', 'Louisiana seafood or meat stew', 'Make roux. Add vegetables and broth. Simmer with protein and seasonings. Serve over rice.', 30, 90, 6, 'Hard', false, 4.7, 123),
    ('Falafel', 'falafel', 'Middle Eastern chickpea fritters', 'Blend chickpeas with herbs and spices. Form and deep fry. Serve with tahini sauce.', 15, 15, 4, 'Easy', false, 4.5, 178),
    ('Vindaloo', 'vindaloo', 'Indian spicy curry', 'Toast spices. Create paste. Cook with meat and potatoes. Simmer until tender.', 20, 45, 4, 'Hard', false, 4.8, 89),
    ('Chicken Piccata', 'chicken-piccata', 'Italian chicken with lemon caper sauce', 'Pan fry thin chicken breasts. Make pan sauce with lemon and capers. Pour over chicken.', 15, 15, 4, 'Easy', false, 4.6, 145),
    ('Bánh Mì', 'banh-mi', 'Vietnamese sandwich', 'Assemble crispy baguette with Vietnamese pâté, pickled vegetables, and proteins.', 15, 5, 1, 'Easy', false, 4.7, 201),
    ('Spanakopita', 'spanakopita', 'Greek spinach pie', 'Layer phyllo and spinach-feta filling. Brush with butter. Bake until golden.', 30, 30, 6, 'Medium', false, 4.7, 87),
    ('Crepes', 'crepes', 'French thin pancakes', 'Make batter. Cook in pan tilting to spread thin. Fill with sweet or savory fillings.', 15, 20, 4, 'Medium', false, 4.6, 123),
    ('Carne Asada', 'carne-asada', 'Mexican grilled marinated beef', 'Marinate beef in citrus and spices. Grill until charred. Slice and serve.', 30, 15, 4, 'Medium', false, 4.8, 156),
    ('Orzo Salad', 'orzo-salad', 'Mediterranean pasta salad', 'Cook orzo. Toss with vegetables, feta, and olive oil dressing. Serve chilled.', 15, 10, 6, 'Easy', false, 4.5, 76),
    ('Mole Poblano', 'mole-poblano', 'Mexican chocolate sauce with spices', 'Toast and grind spices. Mix with chocolate and broth. Simmer and serve with chicken.', 45, 30, 8, 'Hard', false, 4.7, 45),
    ('Sauerbraten', 'sauerbraten', 'German marinated beef roast', 'Marinate beef in vinegar and spices. Braise slowly until tender. Make gravy from drippings.', 120, 180, 8, 'Medium', false, 4.6, 34),
    ('Coquilles St. Jacques', 'coquilles-st-jacques', 'French scallop gratin', 'Poach scallops. Make cream sauce. Fill shells with mixture. Top with breadcrumbs and bake.', 30, 15, 4, 'Hard', false, 4.8, 56),
    ('Khichdi', 'khichdi', 'Indian comfort rice and lentil dish', 'Cook rice and lentils together with turmeric and ghee. Serve with yogurt and pickles.', 15, 30, 4, 'Easy', false, 4.5, 98)
  RETURNING id
)

-- Link recipes to cuisines
INSERT INTO recipe_cuisines (recipe_id, cuisine_id)
SELECT
  ROW_NUMBER() OVER (ORDER BY r.id) + (SELECT COUNT(*) FROM recipes WHERE slug IN ('pasta-carbonara', 'margherita-pizza', 'sushi-roll-platter', 'beef-tacos', 'thai-green-curry', 'french-onion-soup', 'vegetable-stir-fry', 'chicken-tikka-masala', 'tacos-al-pastor', 'moussaka', 'pad-thai', 'risotto-al-tartufo', 'pho-bo', 'enchiladas-verdes', 'shakshuka', 'falafel-wrap', 'paella-valenciana', 'bouillabaisse', 'kimchi-jjigae', 'satay-skewers', 'ceviche', 'goulash', 'tempura', 'ratatouille', 'biryani', 'ramen', 'coq-au-vin', 'tabbouleh', 'burrito-bowl', 'gazpacho', 'schnitzel', 'souvlaki', 'tom-yum-soup', 'lasagna', 'tandoori-chicken', 'empanadas', 'seabass-en-papillote', 'gumbo', 'falafel', 'vindaloo', 'chicken-piccata', 'banh-mi', 'spanakopita', 'crepes', 'carne-asada', 'orzo-salad', 'mole-poblano', 'sauerbraten', 'coquilles-st-jacques', 'khichdi')) - ROW_NUMBER() OVER (ORDER BY r.id),
  c.id
FROM recipes r, cuisines c
WHERE r.slug IN ('pasta-carbonara') AND c.slug = 'italian'
  OR r.slug IN ('sushi-roll-platter') AND c.slug = 'japanese'
  OR r.slug IN ('beef-tacos', 'tacos-al-pastor', 'enchiladas-verdes', 'burrito-bowl', 'carne-asada', 'mole-poblano') AND c.slug = 'mexican'
  OR r.slug IN ('thai-green-curry', 'pad-thai', 'tom-yum-soup') AND c.slug = 'thai'
  OR r.slug IN ('chicken-tikka-masala', 'tandoori-chicken', 'biryani', 'vindaloo', 'khichdi') AND c.slug = 'indian'
  OR r.slug IN ('margherita-pizza', 'risotto-al-tartufo', 'lasagna') AND c.slug = 'italian'
  OR r.slug IN ('french-onion-soup', 'ratatouille', 'bouillabaisse', 'coq-au-vin', 'crepes', 'coquilles-st-jacques') AND c.slug = 'french'
  OR r.slug IN ('moussaka', 'souvlaki', 'spanakopita', 'orzo-salad') AND c.slug = 'greek'
  OR r.slug IN ('pho-bo', 'banh-mi') AND c.slug = 'vietnamese'
  OR r.slug IN ('kimchi-jjigae', 'ramen') AND c.slug = 'korean'
  OR r.slug IN ('satay-skewers') AND c.slug = 'indonesian'
  OR r.slug IN ('ceviche') AND c.slug = 'peruvian'
  OR r.slug IN ('goulash', 'schnitzel') AND c.slug = 'eastern-european'
  OR r.slug IN ('tempura') AND c.slug = 'japanese'
  OR r.slug IN ('shakshuka', 'tabbouleh', 'falafel-wrap', 'falafel') AND c.slug = 'middle-eastern'
  OR r.slug IN ('paella-valenciana', 'gazpacho') AND c.slug = 'spanish'
  OR r.slug IN ('gumbo') AND c.slug = 'american'
  OR r.slug IN ('seabass-en-papillote') AND c.slug = 'french'
  OR r.slug IN ('sauerbraten') AND c.slug = 'german';
