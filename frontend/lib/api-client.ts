import axios, { AxiosInstance } from 'axios';
import { API_BASE_URL } from './constants';

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  },
);

export const api = {
  // Recipes
  getRecipes: (limit = 20, offset = 0) =>
    client.get(`/recipes`, { params: { limit, offset } }),
  getRecipe: (slug: string) => client.get(`/recipes/${slug}`),
  searchRecipes: (query: string) => client.get(`/recipes/search`, { params: { q: query } }),

  // Cuisines
  getCuisines: () => client.get(`/cuisines`),
  getCuisine: (slug: string) => client.get(`/cuisines/${slug}`),
  getRecipesByCuisine: (slug: string, limit = 20, offset = 0) =>
    client.get(`/cuisines/${slug}/recipes`, { params: { limit, offset } }),

  // Dietary Tags
  getDietaryTags: () => client.get(`/dietary-tags`),
  getRecipesByDietaryTag: (slug: string, limit = 20, offset = 0) =>
    client.get(`/dietary-tags/${slug}/recipes`, { params: { limit, offset } }),

  // Occasions
  getOccasions: () => client.get(`/occasions`),
  getOccasion: (slug: string) => client.get(`/occasions/${slug}`),
  getRecipesByOccasion: (slug: string, limit = 20, offset = 0) =>
    client.get(`/occasions/${slug}/recipes`, { params: { limit, offset } }),

  // Auth
  login: (email: string, password: string) =>
    client.post(`/auth/login`, { email, password }),
  register: (email: string, password: string, firstName: string, lastName: string) =>
    client.post(`/auth/register`, { email, password, first_name: firstName, last_name: lastName }),
  logout: () => {
    localStorage.removeItem('token');
  },

  // Users
  getProfile: (userId: string) => client.get(`/users/${userId}`),
  updateProfile: (userId: string, data: any) =>
    client.put(`/users/${userId}`, data),

  // Reviews
  getRecipeReviews: (recipeId: string) =>
    client.get(`/recipes/${recipeId}/reviews`),
  createReview: (recipeId: string, rating: number, comment: string) =>
    client.post(`/reviews`, { recipe_id: recipeId, rating, comment }),

  // Collections
  getUserCollections: (userId: string) =>
    client.get(`/users/${userId}/collections`),
  createCollection: (name: string, description: string) =>
    client.post(`/collections`, { name, description }),
  addRecipeToCollection: (collectionId: string, recipeId: string) =>
    client.post(`/collections/${collectionId}/recipes`, { recipe_id: recipeId }),

  // Blog
  getBlogPosts: (limit = 10, offset = 0) =>
    client.get(`/blog`, { params: { limit, offset } }),
  getBlogPost: (slug: string) => client.get(`/blog/${slug}`),
};

export default client;
