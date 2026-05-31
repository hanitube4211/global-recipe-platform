'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api-client';
import { Recipe, RecipeIngredient } from '@/lib/types';
import { formatTime } from '@/lib/utils';

export default function RecipeDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.getRecipe(slug);
        setRecipe(response.data.data);
        // In a real app, fetch ingredients separately
      } catch (err) {
        setError('Recipe not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchRecipe();
  }, [slug]);

  if (loading) return <div className="text-center py-12">Loading recipe...</div>;
  if (error) return <div className="text-center py-12 text-red-600">{error}</div>;
  if (!recipe) return <div className="text-center py-12">Recipe not found</div>;

  return (
    <div>
      <button
        onClick={() => window.history.back()}
        className="mb-4 text-primary hover:underline"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {recipe.image_url && (
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="w-full h-96 object-cover"
          />
        )}

        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4">{recipe.title}</h1>

          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">
                ★ {recipe.rating_avg.toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">
                ({recipe.rating_count} reviews)
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{recipe.prep_time_minutes}m</div>
              <div className="text-sm text-gray-600">Prep Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{recipe.cook_time_minutes}m</div>
              <div className="text-sm text-gray-600">Cook Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{recipe.servings}</div>
              <div className="text-sm text-gray-600">Servings</div>
            </div>
          </div>

          {recipe.description && (
            <p className="text-lg text-gray-700 mb-8">{recipe.description}</p>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {ingredients.length === 0 ? (
                  <li className="text-gray-600">No ingredients listed</li>
                ) : (
                  ingredients.map((ing) => (
                    <li key={ing.id} className="flex justify-between">
                      <span>{ing.ingredient_name}</span>
                      <span className="text-gray-600">
                        {ing.quantity} {ing.unit}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-4">Instructions</h2>
              <div
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: recipe.instructions }}
              />
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="btn btn-primary">Save Recipe</button>
            <button className="btn btn-outline">Leave a Review</button>
          </div>
        </div>
      </div>
    </div>
  );
}
