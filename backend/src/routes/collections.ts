import { Router } from 'express';
import { collectionController } from '../controllers/collectionController';
import { asyncHandler } from '../middleware/errorHandler';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth';

const router = Router();

router.get('/user/:userId', optionalAuthMiddleware, asyncHandler(collectionController.getUserCollections));
router.post('/', authMiddleware, asyncHandler(collectionController.createCollection));
router.get('/:collectionId/recipes', optionalAuthMiddleware, asyncHandler(collectionController.getCollectionRecipes));
router.post('/:collectionId/recipes', authMiddleware, asyncHandler(collectionController.addRecipeToCollection));
router.delete('/:collectionId/recipes/:recipeId', authMiddleware, asyncHandler(collectionController.removeRecipeFromCollection));
router.put('/:collectionId', authMiddleware, asyncHandler(collectionController.updateCollection));
router.delete('/:collectionId', authMiddleware, asyncHandler(collectionController.deleteCollection));

export default router;
