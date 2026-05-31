import { query } from '../config/database';
import { Cuisine, DietaryTag, Occasion } from '../types';

export const categoryService = {
  // Cuisines
  async getAllCuisines(): Promise<Cuisine[]> {
    const result = await query('SELECT * FROM cuisines ORDER BY name ASC');
    return result.rows;
  },

  async getCuisineById(id: string): Promise<Cuisine | null> {
    const result = await query('SELECT * FROM cuisines WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getCuisineBySlug(slug: string): Promise<Cuisine | null> {
    const result = await query('SELECT * FROM cuisines WHERE slug = $1', [slug]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  // Dietary Tags
  async getAllDietaryTags(): Promise<DietaryTag[]> {
    const result = await query('SELECT * FROM dietary_tags ORDER BY name ASC');
    return result.rows;
  },

  async getDietaryTagById(id: string): Promise<DietaryTag | null> {
    const result = await query('SELECT * FROM dietary_tags WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getDietaryTagBySlug(slug: string): Promise<DietaryTag | null> {
    const result = await query('SELECT * FROM dietary_tags WHERE slug = $1', [slug]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  // Occasions
  async getAllOccasions(): Promise<Occasion[]> {
    const result = await query('SELECT * FROM occasions ORDER BY name ASC');
    return result.rows;
  },

  async getOccasionById(id: string): Promise<Occasion | null> {
    const result = await query('SELECT * FROM occasions WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getOccasionBySlug(slug: string): Promise<Occasion | null> {
    const result = await query('SELECT * FROM occasions WHERE slug = $1', [slug]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getOccasionsByCategory(category: string): Promise<Occasion[]> {
    const result = await query('SELECT * FROM occasions WHERE category = $1 ORDER BY name ASC', [category]);
    return result.rows;
  },
};
