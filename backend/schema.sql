-- Global Recipe Platform PostgreSQL Schema

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  bio TEXT,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at DESC);

-- Cuisines table
CREATE TABLE cuisines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) UNIQUE NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_cuisines_slug ON cuisines(slug);
CREATE INDEX idx_cuisines_name ON cuisines(name);

-- Dietary tags table
CREATE TABLE dietary_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) UNIQUE NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  icon_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_dietary_tags_slug ON dietary_tags(slug);
CREATE INDEX idx_dietary_tags_name ON dietary_tags(name);

-- Occasions table
CREATE TABLE occasions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) UNIQUE NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  category VARCHAR(50),
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_occasions_slug ON occasions(slug);
CREATE INDEX idx_occasions_name ON occasions(name);
CREATE INDEX idx_occasions_category ON occasions(category);

-- Cooking methods table
CREATE TABLE cooking_methods (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) UNIQUE NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_cooking_methods_slug ON cooking_methods(slug);

-- Seasons table
CREATE TABLE seasons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(50) UNIQUE NOT NULL,
  slug VARCHAR(50) UNIQUE NOT NULL,
  season_type VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_seasons_slug ON seasons(slug);

-- Ingredients table
CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) UNIQUE NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100),
  unit_type VARCHAR(50),
  calories_per_unit DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ingredients_slug ON ingredients(slug);
CREATE INDEX idx_ingredients_name ON ingredients USING GIN (name gin_trgm_ops);
CREATE INDEX idx_ingredients_category ON ingredients(category);

-- Recipes table
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  instructions TEXT NOT NULL,
  prep_time_minutes INT,
  cook_time_minutes INT,
  servings INT DEFAULT 4,
  difficulty_level VARCHAR(20),
  author_id UUID REFERENCES users(id) ON DELETE SET NULL,
  image_url VARCHAR(500),
  featured BOOLEAN DEFAULT FALSE,
  rating_avg DECIMAL(3, 2) DEFAULT 0,
  rating_count INT DEFAULT 0,
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_recipes_slug ON recipes(slug);
CREATE INDEX idx_recipes_author_id ON recipes(author_id);
CREATE INDEX idx_recipes_featured ON recipes(featured);
CREATE INDEX idx_recipes_rating_avg ON recipes(rating_avg DESC);
CREATE INDEX idx_recipes_created_at ON recipes(created_at DESC);
CREATE INDEX idx_recipes_views ON recipes(views DESC);
CREATE INDEX idx_recipes_title ON recipes USING GIN (title gin_trgm_ops);

-- Recipe cuisines (many-to-many)
CREATE TABLE recipe_cuisines (
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  cuisine_id UUID NOT NULL REFERENCES cuisines(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, cuisine_id)
);

CREATE INDEX idx_recipe_cuisines_cuisine_id ON recipe_cuisines(cuisine_id);

-- Recipe dietary tags (many-to-many)
CREATE TABLE recipe_dietary_tags (
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  dietary_tag_id UUID NOT NULL REFERENCES dietary_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, dietary_tag_id)
);

CREATE INDEX idx_recipe_dietary_tags_dietary_tag_id ON recipe_dietary_tags(dietary_tag_id);

-- Recipe occasions (many-to-many)
CREATE TABLE recipe_occasions (
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  occasion_id UUID NOT NULL REFERENCES occasions(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, occasion_id)
);

CREATE INDEX idx_recipe_occasions_occasion_id ON recipe_occasions(occasion_id);

-- Recipe cooking methods (many-to-many)
CREATE TABLE recipe_cooking_methods (
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  cooking_method_id UUID NOT NULL REFERENCES cooking_methods(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, cooking_method_id)
);

CREATE INDEX idx_recipe_cooking_methods_cooking_method_id ON recipe_cooking_methods(cooking_method_id);

-- Recipe seasons (many-to-many)
CREATE TABLE recipe_seasons (
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  season_id UUID NOT NULL REFERENCES seasons(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, season_id)
);

CREATE INDEX idx_recipe_seasons_season_id ON recipe_seasons(season_id);

-- Recipe ingredients (many-to-many with quantities)
CREATE TABLE recipe_ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_id UUID NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity DECIMAL(10, 2),
  unit VARCHAR(50),
  notes VARCHAR(255),
  order_index INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_recipe_ingredients_recipe_id ON recipe_ingredients(recipe_id);
CREATE INDEX idx_recipe_ingredients_ingredient_id ON recipe_ingredients(ingredient_id);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_recipe_id ON reviews(recipe_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_created_at ON reviews(created_at DESC);

-- Collections table
CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_collections_user_id ON collections(user_id);
CREATE INDEX idx_collections_is_public ON collections(is_public);
CREATE INDEX idx_collections_created_at ON collections(created_at DESC);

-- Collection recipes (many-to-many)
CREATE TABLE collection_recipes (
  collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (collection_id, recipe_id)
);

CREATE INDEX idx_collection_recipes_recipe_id ON collection_recipes(recipe_id);

-- Blog posts table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  author_id UUID REFERENCES users(id) ON DELETE SET NULL,
  featured_image_url VARCHAR(500),
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_author_id ON blog_posts(author_id);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);
CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at DESC);

-- Blog comments table
CREATE TABLE blog_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  blog_post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_blog_comments_blog_post_id ON blog_comments(blog_post_id);
CREATE INDEX idx_blog_comments_user_id ON blog_comments(user_id);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_recipes_timestamp
BEFORE UPDATE ON recipes
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_reviews_timestamp
BEFORE UPDATE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_collections_timestamp
BEFORE UPDATE ON collections
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_blog_posts_timestamp
BEFORE UPDATE ON blog_posts
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_blog_comments_timestamp
BEFORE UPDATE ON blog_comments
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- Seed data for cuisines (60 total)
INSERT INTO cuisines (name, slug, description) VALUES
('Italian', 'italian', 'Traditional Italian cuisine from across Italy'),
('French', 'french', 'Classic French culinary traditions'),
('Spanish', 'spanish', 'Spanish dishes and tapas'),
('Greek', 'greek', 'Mediterranean Greek cuisine'),
('Portuguese', 'portuguese', 'Portuguese traditional dishes'),
('Chinese', 'chinese', 'Chinese regional cuisines'),
('Japanese', 'japanese', 'Japanese cuisine including sushi and ramen'),
('Korean', 'korean', 'Korean BBQ and traditional dishes'),
('Thai', 'thai', 'Thai curries and street food'),
('Vietnamese', 'vietnamese', 'Vietnamese pho and fresh dishes'),
('Indian', 'indian', 'Indian curries and breads'),
('Middle Eastern', 'middle-eastern', 'Middle Eastern and Lebanese cuisine'),
('Persian', 'persian', 'Persian cuisine from Iran'),
('Turkish', 'turkish', 'Turkish kebabs and mezze'),
('Lebanese', 'lebanese', 'Lebanese Mediterranean cuisine'),
('Mexican', 'mexican', 'Mexican traditional dishes'),
('Caribbean', 'caribbean', 'Caribbean tropical cuisine'),
('Brazilian', 'brazilian', 'Brazilian feijoada and regional dishes'),
('Central American', 'central-american', 'Central American cuisine'),
('British', 'british', 'British traditional foods'),
('Irish', 'irish', 'Irish stews and comfort food'),
('Scandinavian', 'scandinavian', 'Nordic seafood and breads'),
('German', 'german', 'German sausages and hearty meals'),
('Eastern European', 'eastern-european', 'Polish, Hungarian, and Czech dishes'),
('Russian', 'russian', 'Russian borscht and traditional meals'),
('Egyptian', 'egyptian', 'Egyptian street food and traditional dishes'),
('Ethiopian', 'ethiopian', 'Ethiopian injera and stews'),
('Moroccan', 'moroccan', 'Moroccan tagines and couscous'),
('Nigerian', 'nigerian', 'West African Nigerian cuisine'),
('South African', 'south-african', 'South African braai and dishes'),
('American', 'american', 'American comfort food and BBQ'),
('Canadian', 'canadian', 'Canadian poutine and dishes'),
('Australian', 'australian', 'Australian meat pies and cuisine'),
('Filipino', 'filipino', 'Filipino adobo and noodle dishes'),
('Indonesian', 'indonesian', 'Indonesian satay and curries'),
('Malaysian', 'malaysian', 'Malaysian laksa and street food'),
('Singaporean', 'singaporean', 'Singaporean hawker food'),
('Burmese', 'burmese', 'Burmese curries and noodles'),
('Cambodian', 'cambodian', 'Cambodian soups and grilled dishes'),
('Laotian', 'laotian', 'Laotian sticky rice and papaya salad'),
('Pakistani', 'pakistani', 'Pakistani biryani and breads'),
('Bangladeshi', 'bangladeshi', 'Bangladeshi curries and rice'),
('Sri Lankan', 'sri-lankan', 'Sri Lankan curry and hoppers'),
('Turkish', 'turkish-modern', 'Modern Turkish fusion cuisine'),
('Cuban', 'cuban', 'Cuban ropa vieja and rice'),
('Dominican', 'dominican', 'Dominican mofongo and rice'),
('Puerto Rican', 'puerto-rican', 'Puerto Rican mofongo and sofrito'),
('Argentinian', 'argentinian', 'Argentine steaks and empanadas'),
('Peruvian', 'peruvian', 'Peruvian ceviche and potatoes'),
('Chilean', 'chilean', 'Chilean seafood and empanadas'),
('Colombian', 'colombian', 'Colombian arepas and rice'),
('Ecuadorian', 'ecuadorian', 'Ecuadorian locro and ceviche'),
('Venezuelan', 'venezuelan', 'Venezuelan arepas and cachapas'),
('Costa Rican', 'costa-rican', 'Costa Rican gallo pinto and casados'),
('Panamanian', 'panamanian', 'Panamanian ceviche and patacones'),
('Dutch', 'dutch', 'Dutch stroopwafels and cheese'),
('Belgian', 'belgian', 'Belgian waffles and fries'),
('Polish', 'polish', 'Polish pierogis and bigos'),
('Jewish', 'jewish', 'Jewish kosher and traditional cuisine');

-- Seed data for dietary tags (40 total)
INSERT INTO dietary_tags (name, slug, description) VALUES
('Vegan', 'vegan', 'No animal products or byproducts'),
('Vegetarian', 'vegetarian', 'No meat, poultry, or fish'),
('Pescatarian', 'pescatarian', 'No meat or poultry, fish allowed'),
('Gluten-Free', 'gluten-free', 'No wheat, barley, or rye'),
('Dairy-Free', 'dairy-free', 'No milk or dairy products'),
('Nut-Free', 'nut-free', 'No tree nuts or peanuts'),
('Shellfish-Free', 'shellfish-free', 'No shellfish or mollusks'),
('Keto', 'keto', 'Low carb, high fat diet'),
('Paleo', 'paleo', 'Whole foods without grains or legumes'),
('Low-Carb', 'low-carb', 'Reduced carbohydrate content'),
('High-Protein', 'high-protein', 'High protein content'),
('Kosher', 'kosher', 'Prepared according to Jewish dietary laws'),
('Halal', 'halal', 'Prepared according to Islamic dietary laws'),
('Low-Sodium', 'low-sodium', 'Reduced salt content'),
('Low-Sugar', 'low-sugar', 'Low added sugars'),
('Low-Fat', 'low-fat', 'Reduced fat content'),
('Organic', 'organic', 'Made with organic ingredients'),
('Non-GMO', 'non-gmo', 'No genetically modified ingredients'),
('Budget-Friendly', 'budget-friendly', 'Affordable and economical'),
('Quick', 'quick', 'Ready in 30 minutes or less'),
('Slow-Cooker', 'slow-cooker', 'Can be made in a slow cooker'),
('Air-Fryer', 'air-fryer', 'Can be made in an air fryer'),
('Freezer-Friendly', 'freezer-friendly', 'Can be frozen for later'),
('Make-Ahead', 'make-ahead', 'Can be prepared in advance'),
('Whole-Grain', 'whole-grain', 'Made with whole grains'),
('High-Fiber', 'high-fiber', 'High dietary fiber content'),
('Heart-Healthy', 'heart-healthy', 'Supports cardiovascular health'),
('Mediterranean', 'mediterranean', 'Mediterranean diet style'),
('DASH Diet', 'dash-diet', 'Dietary Approaches to Stop Hypertension'),
('Diabetic-Friendly', 'diabetic-friendly', 'Suitable for diabetic diets'),
('Egg-Free', 'egg-free', 'No eggs or egg products'),
('Soy-Free', 'soy-free', 'No soy or soy products'),
('Corn-Free', 'corn-free', 'No corn or corn products'),
('Sesame-Free', 'sesame-free', 'No sesame or sesame products'),
('Tree-Nut-Free', 'tree-nut-free', 'No tree nuts'),
('Peanut-Free', 'peanut-free', 'No peanuts'),
('Refined-Sugar-Free', 'refined-sugar-free', 'No refined sugars'),
('Whole-Food-Plant-Based', 'whole-food-plant-based', 'Minimally processed plant foods'),
('Clean-Eating', 'clean-eating', 'Natural unprocessed foods'),
('Intermittent-Fasting-Friendly', 'intermittent-fasting-friendly', 'Suitable for intermittent fasting');

-- Seed data for occasions (80 total)
INSERT INTO occasions (name, slug, category, description) VALUES
('New Year''s Eve', 'new-years-eve', 'Holiday', 'December 31st celebration'),
('New Year''s Day', 'new-years-day', 'Holiday', 'January 1st'),
('Valentine''s Day', 'valentines-day', 'Holiday', 'February 14th romantic dinner'),
('St. Patrick''s Day', 'st-patricks-day', 'Holiday', 'March 17th Irish celebration'),
('Easter', 'easter', 'Holiday', 'Spring religious celebration'),
('Mother''s Day', 'mothers-day', 'Holiday', 'Celebrate mothers'),
('Father''s Day', 'fathers-day', 'Holiday', 'Celebrate fathers'),
('Independence Day', 'independence-day', 'Holiday', 'July 4th American celebration'),
('Labor Day', 'labor-day', 'Holiday', 'September 1st weekend'),
('Halloween', 'halloween', 'Holiday', 'October 31st costume party'),
('Thanksgiving', 'thanksgiving', 'Holiday', 'November gratitude dinner'),
('Christmas', 'christmas', 'Holiday', 'December 25th celebration'),
('Hanukkah', 'hanukkah', 'Holiday', 'Jewish eight-day celebration'),
('Diwali', 'diwali', 'Holiday', 'Festival of Lights'),
('Lunar New Year', 'lunar-new-year', 'Holiday', 'Chinese New Year'),
('Ramadan', 'ramadan', 'Holiday', 'Islamic month of fasting'),
('Eid al-Fitr', 'eid-al-fitr', 'Holiday', 'Breaking of fast'),
('Eid al-Adha', 'eid-al-adha', 'Holiday', 'Festival of sacrifice'),
('Rosh Hashanah', 'rosh-hashanah', 'Holiday', 'Jewish New Year'),
('Yom Kippur', 'yom-kippur', 'Holiday', 'Jewish Day of Atonement'),
('Cinco de Mayo', 'cinco-de-mayo', 'Holiday', 'Mexican celebration'),
('Boxing Day', 'boxing-day', 'Holiday', 'December 26th'),
('Bastille Day', 'bastille-day', 'Holiday', 'July 14th French celebration'),
('Birthday Party', 'birthday-party', 'Event', 'Celebrate someone''s birthday'),
('Wedding', 'wedding', 'Event', 'Marriage celebration'),
('Graduation', 'graduation', 'Event', 'School/University completion'),
('Anniversary', 'anniversary', 'Event', 'Celebrate years together'),
('Promotion', 'promotion', 'Event', 'Career advancement'),
('Engagement', 'engagement', 'Event', 'Getting engaged'),
('Baby Shower', 'baby-shower', 'Event', 'Welcoming a new baby'),
('Bridal Shower', 'bridal-shower', 'Event', 'Pre-wedding celebration'),
('Housewarming', 'housewarming', 'Event', 'New home celebration'),
('Potluck', 'potluck', 'Gathering', 'Everyone brings a dish'),
('Dinner Party', 'dinner-party', 'Gathering', 'Formal or casual gathering'),
('Game Night', 'game-night', 'Gathering', 'Games and snacks'),
('Movie Night', 'movie-night', 'Gathering', 'Film and food'),
('Picnic', 'picnic', 'Gathering', 'Outdoor eating'),
('Beach Day', 'beach-day', 'Gathering', 'Seaside outing'),
('Camping', 'camping', 'Gathering', 'Outdoor camping trip'),
('Tailgate', 'tailgate', 'Gathering', 'Pre-game party'),
('Bonfire', 'bonfire', 'Gathering', 'Outdoor fire gathering'),
('Backyard BBQ', 'backyard-bbq', 'Gathering', 'Grilling at home'),
('Spring', 'spring', 'Season', 'March to May'),
('Summer', 'summer', 'Season', 'June to August'),
('Fall', 'fall', 'Season', 'September to November'),
('Winter', 'winter', 'Season', 'December to February'),
('January', 'january', 'Month', 'New Year month'),
('February', 'february', 'Month', 'Valentine''s month'),
('March', 'march', 'Month', 'Spring month'),
('April', 'april', 'Month', 'Spring month'),
('May', 'may', 'Month', 'Late spring'),
('June', 'june', 'Month', 'Early summer'),
('July', 'july', 'Month', 'Mid summer'),
('August', 'august', 'Month', 'Late summer'),
('September', 'september', 'Month', 'Early fall'),
('October', 'october', 'Month', 'Mid fall'),
('November', 'november', 'Month', 'Late fall'),
('December', 'december', 'Month', 'Holiday month'),
('Breakfast', 'breakfast', 'Meal', 'Morning meal'),
('Brunch', 'brunch', 'Meal', 'Late morning meal'),
('Lunch', 'lunch', 'Meal', 'Midday meal'),
('Dinner', 'dinner', 'Meal', 'Evening meal'),
('Appetizers', 'appetizers', 'Meal', 'Starter dishes'),
('Desserts', 'desserts', 'Meal', 'Sweet treats'),
('Snacks', 'snacks', 'Meal', 'Light bites'),
('Date Night', 'date-night', 'Occasion', 'Romantic evening'),
('Family Dinner', 'family-dinner', 'Occasion', 'Meal with family'),
('Kids Meal', 'kids-meal', 'Occasion', 'Child-friendly food'),
('Solo Meal', 'solo-meal', 'Occasion', 'Dining alone'),
('Comfort Food', 'comfort-food', 'Mood', 'Cozy satisfying meal'),
('Healthy Eating', 'healthy-eating', 'Mood', 'Nutritious meal'),
('Indulgent', 'indulgent', 'Mood', 'Treat yourself'),
('Quick Weeknight', 'quick-weeknight', 'Mood', 'Easy weekday dinner'),
('Romantic', 'romantic', 'Mood', 'Special intimate meal');

-- Seed data for cooking methods
INSERT INTO cooking_methods (name, slug, description) VALUES
('Baking', 'baking', 'Dry heat cooking in an oven'),
('Roasting', 'roasting', 'High-heat dry cooking'),
('Grilling', 'grilling', 'Cooking over open flame or heat'),
('Broiling', 'broiling', 'Cooking under direct heat'),
('Pan-Frying', 'pan-frying', 'Cooking in a pan with oil'),
('Deep-Frying', 'deep-frying', 'Cooking submerged in oil'),
('Boiling', 'boiling', 'Cooking in hot water'),
('Steaming', 'steaming', 'Cooking with steam'),
('Slow-Cooking', 'slow-cooking', 'Long slow moist heat cooking'),
('Pressure-Cooking', 'pressure-cooking', 'Fast cooking under pressure'),
('Stir-Frying', 'stir-frying', 'Quick cooking with constant movement'),
('Braising', 'braising', 'Long slow cooking with liquid'),
('Poaching', 'poaching', 'Gentle cooking in liquid'),
('Air-Frying', 'air-frying', 'Cooking with circulating hot air'),
('Smoking', 'smoking', 'Cooking with smoke'),
('Sous-Vide', 'sous-vide', 'Precision cooking in water bath'),
('Simmering', 'simmering', 'Cooking just below boiling point'),
('Microwaving', 'microwaving', 'Cooking with microwave radiation'),
('Blending', 'blending', 'Mixing ingredients into smooth mixture'),
('Grilling (Stovetop)', 'grilling-stovetop', 'Using a grill pan on stovetop');

-- Seed data for seasons
INSERT INTO seasons (name, slug, season_type) VALUES
('Spring', 'spring', 'season'),
('Summer', 'summer', 'season'),
('Fall', 'fall', 'season'),
('Winter', 'winter', 'season'),
('January', 'january', 'month'),
('February', 'february', 'month'),
('March', 'march', 'month'),
('April', 'april', 'month'),
('May', 'may', 'month'),
('June', 'june', 'month'),
('July', 'july', 'month'),
('August', 'august', 'month'),
('September', 'september', 'month'),
('October', 'october', 'month'),
('November', 'november', 'month'),
('December', 'december', 'month');
