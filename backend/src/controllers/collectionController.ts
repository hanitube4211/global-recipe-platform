import { Request, Response } from 'express';
import { collectionService } from '../services/collectionService';

export const collectionController = {
  async getUserCollections(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { collections, total } = await collectionService.getUserCollections(userId, limit, offset);

      res.json({
        success: true,
        data: collections,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching collections:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch collections' });
    }
  },

  async createCollection(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { name, description, is_public } = req.body;

      if (!name) {
        return res.status(400).json({ success: false, error: 'Collection name is required' });
      }

      const collection = await collectionService.createCollection(
        req.user.id,
        name,
        description,
        is_public || false
      );

      res.status(201).json({
        success: true,
        data: collection,
      });
    } catch (error) {
      console.error('Error creating collection:', error);
      res.status(500).json({ success: false, error: 'Failed to create collection' });
    }
  },

  async getCollectionRecipes(req: Request, res: Response) {
    try {
      const { collectionId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { recipes, total } = await collectionService.getCollectionRecipes(collectionId, limit, offset);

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
      console.error('Error fetching collection recipes:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recipes' });
    }
  },

  async addRecipeToCollection(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { collectionId } = req.params;
      const { recipe_id } = req.body;

      if (!recipe_id) {
        return res.status(400).json({ success: false, error: 'Recipe ID is required' });
      }

      await collectionService.addRecipeToCollection(collectionId, recipe_id);

      res.status(201).json({
        success: true,
        message: 'Recipe added to collection',
      });
    } catch (error) {
      console.error('Error adding recipe:', error);
      res.status(500).json({ success: false, error: 'Failed to add recipe' });
    }
  },

  async removeRecipeFromCollection(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { collectionId, recipeId } = req.params;

      await collectionService.removeRecipeFromCollection(collectionId, recipeId);

      res.json({
        success: true,
        message: 'Recipe removed from collection',
      });
    } catch (error) {
      console.error('Error removing recipe:', error);
      res.status(500).json({ success: false, error: 'Failed to remove recipe' });
    }
  },

  async updateCollection(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { collectionId } = req.params;
      const { name, description, is_public } = req.body;

      const collection = await collectionService.updateCollection(collectionId, {
        name,
        description,
        is_public,
      } as any);

      res.json({
        success: true,
        data: collection,
      });
    } catch (error) {
      console.error('Error updating collection:', error);
      res.status(500).json({ success: false, error: 'Failed to update collection' });
    }
  },

  async deleteCollection(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const { collectionId } = req.params;

      await collectionService.deleteCollection(collectionId);

      res.json({
        success: true,
        message: 'Collection deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting collection:', error);
      res.status(500).json({ success: false, error: 'Failed to delete collection' });
    }
  },
};
