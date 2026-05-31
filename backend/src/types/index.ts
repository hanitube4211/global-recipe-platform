export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description?: string;
  instructions: string;
  prep_time_minutes?: number;
  cook_time_minutes?: number;
  servings: number;
  difficulty_level?: string;
  author_id?: string;
  image_url?: string;
  featured: boolean;
  rating_avg: number;
  rating_count: number;
  views: number;
  created_at: Date;
  updated_at: Date;
}

export interface RecipeIngredient {
  id: string;
  recipe_id: string;
  ingredient_id: string;
  quantity?: number;
  unit?: string;
  notes?: string;
  order_index?: number;
}

export interface Ingredient {
  id: string;
  name: string;
  slug: string;
  category?: string;
  unit_type?: string;
  calories_per_unit?: number;
}

export interface Cuisine {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
}

export interface DietaryTag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon_url?: string;
}

export interface Occasion {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category?: string;
  image_url?: string;
}

export interface Review {
  id: string;
  recipe_id: string;
  user_id: string;
  rating: number;
  comment?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  is_public: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author_id?: string;
  featured_image_url?: string;
  published: boolean;
  published_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface BlogComment {
  id: string;
  blog_post_id: string;
  user_id?: string;
  comment: string;
  created_at: Date;
  updated_at: Date;
}

export interface JWTPayload {
  id: string;
  email: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  limit: number;
  offset: number;
}
