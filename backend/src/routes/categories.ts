import { Router } from 'express';
import { categoryController } from '../controllers/categoryController';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

// Cuisines
router.get('/cuisines', asyncHandler(categoryController.getCuisines));
router.get('/cuisines/:slug', asyncHandler(categoryController.getCuisineBySlug));

// Dietary Tags
router.get('/dietary-tags', asyncHandler(categoryController.getDietaryTags));
router.get('/dietary-tags/:slug', asyncHandler(categoryController.getDietaryTagBySlug));

// Occasions
router.get('/occasions', asyncHandler(categoryController.getOccasions));
router.get('/occasions/:slug', asyncHandler(categoryController.getOccasionBySlug));
router.get('/occasions/category/:category', asyncHandler(categoryController.getOccasionsByCategory));

export default router;
