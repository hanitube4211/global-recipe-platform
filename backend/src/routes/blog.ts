import { Router } from 'express';
import { blogController } from '../controllers/blogController';
import { asyncHandler } from '../middleware/errorHandler';
import { optionalAuthMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', optionalAuthMiddleware, asyncHandler(blogController.getBlogPosts));
router.get('/:slug', optionalAuthMiddleware, asyncHandler(blogController.getBlogPostBySlug));
router.get('/:postId/comments', optionalAuthMiddleware, asyncHandler(blogController.getBlogComments));
router.post('/:postId/comments', optionalAuthMiddleware, asyncHandler(blogController.createBlogComment));

export default router;
