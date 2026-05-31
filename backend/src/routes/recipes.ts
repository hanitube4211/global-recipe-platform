import { Router } from 'express';
import { recipeController } from '../controllers/recipeController';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// Public routes
router.get('/', asyncHandler(recipeController.getRecipes));
router.get('/featured', asyncHandler(recipeController.getFeaturedRecipes));
router.get('/search', asyncHandler(recipeController.searchRecipes));
router.get('/cuisine/:cuisineId', asyncHandler(recipeController.getRecipesByCuisine));
router.get('/dietary-tag/:tagId', asyncHandler(recipeController.getRecipesByDietaryTag));
router.get('/occasion/:occasionId', asyncHandler(recipeController.getRecipesByOccasion));
router.get('/:slug', asyncHandler(recipeController.getRecipeBySlug));

export default router;
