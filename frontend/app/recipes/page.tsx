'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api-client';
import { Recipe } from '@/lib/types';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await api.getRecipes();
        setRecipes(response.data.data || []);
      } catch (err) {
        setError('Failed to load recipes');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  if (loading) return <div className="text-center py-12">Loading recipes...</div>;
  if (error) return <div className="text-center py-12 text-red-600">{error}</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">All Recipes</h1>

      <div className="mb-8 flex gap-4">
        <input
          type="search"
          placeholder="Search recipes..."
          className="flex-1 px-4 py-2 border rounded-lg"
        />
        <button className="btn btn-primary">Search</button>
      </div>

      <div className="recipe-grid">
        {recipes.length === 0 ? (
          <p className="col-span-full text-center py-12">No recipes found</p>
        ) : (
          recipes.map((recipe) => (
            <a
              key={recipe.id}
              href={`/recipes/${recipe.slug}`}
              className="card p-6 hover:shadow-xl transition"
            >
              {recipe.image_url && (
                <img
                  src={recipe.image_url}
                  alt={recipe.title}
                  className="w-full h-48 object-cover rounded mb-4"
                />
              )}
              <h3 className="text-xl font-bold mb-2">{recipe.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-500">★ {recipe.rating_avg.toFixed(1)}</span>
                <span className="text-sm text-gray-500">
                  {recipe.servings} servings
                </span>
              </div>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
