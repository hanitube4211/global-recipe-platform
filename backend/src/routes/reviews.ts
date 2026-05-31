import { Router } from 'express';
import { reviewController } from '../controllers/reviewController';
import { asyncHandler } from '../middleware/errorHandler';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth';

const router = Router();

router.get('/recipe/:recipeId', optionalAuthMiddleware, asyncHandler(reviewController.getRecipeReviews));
router.post('/', authMiddleware, asyncHandler(reviewController.createReview));
router.get('/user/:userId', optionalAuthMiddleware, asyncHandler(reviewController.getUserReviews));
router.delete('/:reviewId', authMiddleware, asyncHandler(reviewController.deleteReview));

export default router;
