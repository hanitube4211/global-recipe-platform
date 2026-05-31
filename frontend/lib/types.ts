export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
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
  created_at: string;
  updated_at: string;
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
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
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
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface RecipeIngredient {
  id: string;
  recipe_id: string;
  ingredient_id: string;
  ingredient_name: string;
  quantity?: number;
  unit?: string;
  notes?: string;
  order_index?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}
