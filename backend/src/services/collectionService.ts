import { query } from '../config/database';
import { Collection } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const collectionService = {
  async getUserCollections(userId: string, limit: number = 20, offset: number = 0): Promise<{ collections: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM collections WHERE user_id = $1', [userId]);
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT c.*, COUNT(cr.recipe_id) as recipe_count
       FROM collections c
       LEFT JOIN collection_recipes cr ON c.id = cr.collection_id
       WHERE c.user_id = $1
       GROUP BY c.id
       ORDER BY c.created_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return { collections: result.rows, total };
  },

  async createCollection(userId: string, name: string, description?: string, isPublic: boolean = false): Promise<Collection> {
    const id = uuidv4();

    const result = await query(
      `INSERT INTO collections (id, user_id, name, description, is_public)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, name, description, is_public, created_at, updated_at`,
      [id, userId, name, description || null, isPublic]
    );

    return result.rows[0];
  },

  async getCollectionById(collectionId: string): Promise<Collection | null> {
    const result = await query('SELECT * FROM collections WHERE id = $1', [collectionId]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getCollectionRecipes(collectionId: string, limit: number = 20, offset: number = 0): Promise<{ recipes: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM collection_recipes WHERE collection_id = $1', [collectionId]);
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT r.* FROM recipes r
       JOIN collection_recipes cr ON r.id = cr.recipe_id
       WHERE cr.collection_id = $1
       ORDER BY cr.added_at DESC LIMIT $2 OFFSET $3`,
      [collectionId, limit, offset]
    );

    return { recipes: result.rows, total };
  },

  async addRecipeToCollection(collectionId: string, recipeId: string): Promise<void> {
    // Check if recipe already exists in collection
    const check = await query(
      'SELECT * FROM collection_recipes WHERE collection_id = $1 AND recipe_id = $2',
      [collectionId, recipeId]
    );

    if (check.rows.length === 0) {
      await query(
        'INSERT INTO collection_recipes (collection_id, recipe_id) VALUES ($1, $2)',
        [collectionId, recipeId]
      );
    }
  },

  async removeRecipeFromCollection(collectionId: string, recipeId: string): Promise<void> {
    await query(
      'DELETE FROM collection_recipes WHERE collection_id = $1 AND recipe_id = $2',
      [collectionId, recipeId]
    );
  },

  async updateCollection(collectionId: string, data: Partial<Collection>): Promise<Collection> {
    const { name, description, is_public } = data;

    const result = await query(
      `UPDATE collections
       SET name = COALESCE($2, name),
           description = COALESCE($3, description),
           is_public = COALESCE($4, is_public),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING id, user_id, name, description, is_public, created_at, updated_at`,
      [collectionId, name, description, is_public]
    );

    return result.rows[0];
  },

  async deleteCollection(collectionId: string): Promise<void> {
    await query('DELETE FROM collections WHERE id = $1', [collectionId]);
  },
};
