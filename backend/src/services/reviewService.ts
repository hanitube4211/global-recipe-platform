import { query } from '../config/database';
import { Review } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const reviewService = {
  async getRecipeReviews(recipeId: string, limit: number = 20, offset: number = 0): Promise<{ reviews: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM reviews WHERE recipe_id = $1', [recipeId]);
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT r.*, u.email, u.first_name, u.last_name
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       WHERE r.recipe_id = $1
       ORDER BY r.created_at DESC LIMIT $2 OFFSET $3`,
      [recipeId, limit, offset]
    );

    return { reviews: result.rows, total };
  },

  async createReview(recipeId: string, userId: string, rating: number, comment?: string): Promise<Review> {
    const id = uuidv4();

    const result = await query(
      `INSERT INTO reviews (id, recipe_id, user_id, rating, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, recipe_id, user_id, rating, comment, created_at, updated_at`,
      [id, recipeId, userId, rating, comment || null]
    );

    // Update recipe rating
    await this.updateRecipeRating(recipeId);

    return result.rows[0];
  },

  async updateRecipeRating(recipeId: string): Promise<void> {
    await query(
      `UPDATE recipes
       SET rating_avg = (
         SELECT AVG(rating)::NUMERIC(3,2)
         FROM reviews
         WHERE recipe_id = $1
       ),
       rating_count = (
         SELECT COUNT(*)
         FROM reviews
         WHERE recipe_id = $1
       )
       WHERE id = $1`,
      [recipeId]
    );
  },

  async getUserReviews(userId: string, limit: number = 20, offset: number = 0): Promise<{ reviews: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM reviews WHERE user_id = $1', [userId]);
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT r.*, rec.title as recipe_title, rec.slug as recipe_slug
       FROM reviews r
       JOIN recipes rec ON r.recipe_id = rec.id
       WHERE r.user_id = $1
       ORDER BY r.created_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return { reviews: result.rows, total };
  },

  async deleteReview(reviewId: string): Promise<void> {
    const review = await query('SELECT recipe_id FROM reviews WHERE id = $1', [reviewId]);
    if (review.rows.length > 0) {
      const recipeId = review.rows[0].recipe_id;
      await query('DELETE FROM reviews WHERE id = $1', [reviewId]);
      await this.updateRecipeRating(recipeId);
    }
  },
};
