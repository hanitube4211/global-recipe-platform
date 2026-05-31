import { Router } from 'express';
import { userController } from '../controllers/userController';
import { asyncHandler } from '../middleware/errorHandler';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/me', authMiddleware, asyncHandler(userController.getMyProfile));
router.get('/:userId', asyncHandler(userController.getUserProfile));
router.put('/:userId', authMiddleware, asyncHandler(userController.updateUserProfile));

export default router;
