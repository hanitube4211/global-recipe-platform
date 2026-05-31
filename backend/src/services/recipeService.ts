import { query } from '../config/database';
import { Recipe, RecipeIngredient } from '../types';

export const recipeService = {
  async getAllRecipes(limit: number = 20, offset: number = 0): Promise<{ recipes: Recipe[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM recipes');
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT * FROM recipes ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return { recipes: result.rows, total };
  },

  async getRecipeBySlug(slug: string): Promise<Recipe | null> {
    const result = await query('SELECT * FROM recipes WHERE slug = $1', [slug]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getRecipeById(id: string): Promise<Recipe | null> {
    const result = await query('SELECT * FROM recipes WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getRecipeIngredients(recipeId: string): Promise<any[]> {
    const result = await query(
      `SELECT ri.*, i.name as ingredient_name
       FROM recipe_ingredients ri
       JOIN ingredients i ON ri.ingredient_id = i.id
       WHERE ri.recipe_id = $1
       ORDER BY ri.order_index`,
      [recipeId]
    );
    return result.rows;
  },

  async getRecipeCuisines(recipeId: string): Promise<any[]> {
    const result = await query(
      `SELECT c.* FROM cuisines c
       JOIN recipe_cuisines rc ON c.id = rc.cuisine_id
       WHERE rc.recipe_id = $1`,
      [recipeId]
    );
    return result.rows;
  },

  async getRecipeDietaryTags(recipeId: string): Promise<any[]> {
    const result = await query(
      `SELECT dt.* FROM dietary_tags dt
       JOIN recipe_dietary_tags rdt ON dt.id = rdt.dietary_tag_id
       WHERE rdt.recipe_id = $1`,
      [recipeId]
    );
    return result.rows;
  },

  async getRecipeOccasions(recipeId: string): Promise<any[]> {
    const result = await query(
      `SELECT o.* FROM occasions o
       JOIN recipe_occasions ro ON o.id = ro.occasion_id
       WHERE ro.recipe_id = $1`,
      [recipeId]
    );
    return result.rows;
  },

  async searchRecipes(query_text: string, limit: number = 20, offset: number = 0): Promise<{ recipes: Recipe[]; total: number }> {
    const countResult = await query(
      `SELECT COUNT(*) FROM recipes WHERE title ILIKE $1 OR description ILIKE $1`,
      [`%${query_text}%`]
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT * FROM recipes
       WHERE title ILIKE $1 OR description ILIKE $1
       ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
      [`%${query_text}%`, limit, offset]
    );
    return { recipes: result.rows, total };
  },

  async getRecipesByCuisine(cuisineId: string, limit: number = 20, offset: number = 0): Promise<{ recipes: Recipe[]; total: number }> {
    const countResult = await query(
      `SELECT COUNT(*) FROM recipes r
       JOIN recipe_cuisines rc ON r.id = rc.recipe_id
       WHERE rc.cuisine_id = $1`,
      [cuisineId]
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT DISTINCT r.* FROM recipes r
       JOIN recipe_cuisines rc ON r.id = rc.recipe_id
       WHERE rc.cuisine_id = $1
       ORDER BY r.created_at DESC LIMIT $2 OFFSET $3`,
      [cuisineId, limit, offset]
    );
    return { recipes: result.rows, total };
  },

  async getRecipesByDietaryTag(tagId: string, limit: number = 20, offset: number = 0): Promise<{ recipes: Recipe[]; total: number }> {
    const countResult = await query(
      `SELECT COUNT(*) FROM recipes r
       JOIN recipe_dietary_tags rdt ON r.id = rdt.recipe_id
       WHERE rdt.dietary_tag_id = $1`,
      [tagId]
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT DISTINCT r.* FROM recipes r
       JOIN recipe_dietary_tags rdt ON r.id = rdt.recipe_id
       WHERE rdt.dietary_tag_id = $1
       ORDER BY r.created_at DESC LIMIT $2 OFFSET $3`,
      [tagId, limit, offset]
    );
    return { recipes: result.rows, total };
  },

  async getRecipesByOccasion(occasionId: string, limit: number = 20, offset: number = 0): Promise<{ recipes: Recipe[]; total: number }> {
    const countResult = await query(
      `SELECT COUNT(*) FROM recipes r
       JOIN recipe_occasions ro ON r.id = ro.recipe_id
       WHERE ro.occasion_id = $1`,
      [occasionId]
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT DISTINCT r.* FROM recipes r
       JOIN recipe_occasions ro ON r.id = ro.recipe_id
       WHERE ro.occasion_id = $1
       ORDER BY r.created_at DESC LIMIT $2 OFFSET $3`,
      [occasionId, limit, offset]
    );
    return { recipes: result.rows, total };
  },

  async getFeaturedRecipes(limit: number = 10): Promise<Recipe[]> {
    const result = await query(
      `SELECT * FROM recipes WHERE featured = true ORDER BY rating_avg DESC LIMIT $1`,
      [limit]
    );
    return result.rows;
  },

  async incrementRecipeViews(recipeId: string): Promise<void> {
    await query('UPDATE recipes SET views = views + 1 WHERE id = $1', [recipeId]);
  },
};
