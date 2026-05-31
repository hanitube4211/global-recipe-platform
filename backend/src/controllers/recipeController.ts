import { Request, Response } from 'express';
import { recipeService } from '../services/recipeService';
import { AppError } from '../middleware/errorHandler';

export const recipeController = {
  async getRecipes(req: Request, res: Response) {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await recipeService.getAllRecipes(limit, offset);

      res.json({
        success: true,
        data: recipes,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },

  async getRecipeBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const recipe = await recipeService.getRecipeBySlug(slug);

      if (!recipe) {
        return res.status(404).json({ success: false, error: 'Recipe not found' });
      }

      // Increment views
      await recipeService.incrementRecipeViews(recipe.id);

      // Get related data
      const [ingredients, cuisines, dietaryTags, occasions] = await Promise.all([
        recipeService.getRecipeIngredients(recipe.id),
        recipeService.getRecipeCuisines(recipe.id),
        recipeService.getRecipeDietaryTags(recipe.id),
        recipeService.getRecipeOccasions(recipe.id),
      ]);

      res.json({
        success: true,
        data: {
          ...recipe,
          ingredients,
          cuisines,
          dietary_tags: dietaryTags,
          occasions,
        },
      });
    } catch (error) {
      console.error('Error fetching recipe:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipe' });
    }
  },

  async searchRecipes(req: Request, res: Response) {
    try {
      const searchQuery = req.query.q as string;
      if (!searchQuery || searchQuery.length < 2) {
        return res.status(400).json({ success: false, error: 'Search query too short' });
      }

      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await recipeService.searchRecipes(searchQuery, limit, offset);

      res.json({
        success: true,
        data: recipes,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error searching recipes:', error);
      res.status(500).json({ success: false, error: 'Search failed' });
    }
  },

  async getRecipesByCuisine(req: Request, res: Response) {
    try {
      const { cuisineId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await recipeService.getRecipesByCuisine(cuisineId, limit, offset);

      res.json({
        success: true,
        data: recipes,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching cuisine recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },

  async getRecipesByDietaryTag(req: Request, res: Response) {
    try {
      const { tagId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await recipeService.getRecipesByDietaryTag(tagId, limit, offset);

      res.json({
        success: true,
        data: recipes,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching dietary tag recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },

  async getRecipesByOccasion(req: Request, res: Response) {
    try {
      const { occasionId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await recipeService.getRecipesByOccasion(occasionId, limit, offset);

      res.json({
        success: true,
        data: recipes,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching occasion recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },

  async getFeaturedRecipes(req: Request, res: Response) {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 50);
      const recipes = await recipeService.getFeaturedRecipes(limit);

      res.json({
        success: true,
        data: recipes,
      });
    } catch (error) {
      console.error('Error fetching featured recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },
};
