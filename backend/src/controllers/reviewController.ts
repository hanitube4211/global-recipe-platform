import { Request, Response } from 'express';
import { reviewService } from '../services/reviewService';

export const reviewController = {
  async getRecipeReviews(req: Request, res: Response) {
    try {
      const { recipeId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { reviews, total } = await reviewService.getRecipeReviews(recipeId, limit, offset);

      res.json({
        success: true,
        data: reviews,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching reviews:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch reviews' });
    }
  },

  async createReview(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { recipe_id, rating, comment } = req.body;

      if (!recipe_id || !rating) {
        return res.status(400).json({ success: false, error: 'Recipe ID and rating are required' });
      }

      if (rating < 1 || rating > 5) {
        return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
      }

      const review = await reviewService.createReview(recipe_id, req.user.id, rating, comment);

      res.status(201).json({
        success: true,
        data: review,
      });
    } catch (error) {
      console.error('Error creating review:', error);
      res.status(500).json({ success: false, error: 'Failed to create review' });
    }
  },

  async getUserReviews(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { reviews, total } = await reviewService.getUserReviews(userId, limit, offset);

      res.json({
        success: true,
        data: reviews,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch reviews' });
    }
  },

  async deleteReview(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { reviewId } = req.params;

      await reviewService.deleteReview(reviewId);

      res.json({
        success: true,
        message: 'Review deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting review:', error);
      res.status(500).json({ success: false, error: 'Failed to delete review' });
    }
  },
};
