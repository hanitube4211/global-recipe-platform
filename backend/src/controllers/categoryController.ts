import { Request, Response } from 'express';
import { categoryService } from '../services/categoryService';

export const categoryController = {
  async getCuisines(req: Request, res: Response) {
    try {
      const cuisines = await categoryService.getAllCuisines();
      res.json({
        success: true,
        data: cuisines,
      });
    } catch (error) {
      console.error('Error fetching cuisines:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch cuisines' });
    }
  },

  async getCuisineBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const cuisine = await categoryService.getCuisineBySlug(slug);

      if (!cuisine) {
        return res.status(404).json({ success: false, error: 'Cuisine not found' });
      }

      res.json({
        success: true,
        data: cuisine,
      });
    } catch (error) {
      console.error('Error fetching cuisine:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch cuisine' });
    }
  },

  async getDietaryTags(req: Request, res: Response) {
    try {
      const tags = await categoryService.getAllDietaryTags();
      res.json({
        success: true,
        data: tags,
      });
    } catch (error) {
      console.error('Error fetching dietary tags:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch dietary tags' });
    }
  },

  async getDietaryTagBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const tag = await categoryService.getDietaryTagBySlug(slug);

      if (!tag) {
        return res.status(404).json({ success: false, error: 'Dietary tag not found' });
      }

      res.json({
        success: true,
        data: tag,
      });
    } catch (error) {
      console.error('Error fetching dietary tag:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch dietary tag' });
    }
  },

  async getOccasions(req: Request, res: Response) {
    try {
      const occasions = await categoryService.getAllOccasions();
      res.json({
        success: true,
        data: occasions,
      });
    } catch (error) {
      console.error('Error fetching occasions:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch occasions' });
    }
  },

  async getOccasionBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const occasion = await categoryService.getOccasionBySlug(slug);

      if (!occasion) {
        return res.status(404).json({ success: false, error: 'Occasion not found' });
      }

      res.json({
        success: true,
        data: occasion,
      });
    } catch (error) {
      console.error('Error fetching occasion:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch occasion' });
    }
  },

  async getOccasionsByCategory(req: Request, res: Response) {
    try {
      const { category } = req.params;
      const occasions = await categoryService.getOccasionsByCategory(category);

      res.json({
        success: true,
        data: occasions,
      });
    } catch (error) {
      console.error('Error fetching occasions:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch occasions' });
    }
  },
};
