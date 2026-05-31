'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Script from 'next/script';
import { api } from '@/lib/api-client';
import { Recipe, RecipeIngredient } from '@/lib/types';
import { formatTime, formatDate } from '@/lib/utils';
import RatingStars from '@/components/RatingStars';
import { recipeSchema, breadcrumbSchema } from '@/lib/seo';

export default function RecipeDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.getRecipe(slug);
        const data = response.data.data;
        setRecipe(data);
        setIngredients(data.ingredients || []);
      } catch (err) {
        setError('Recipe not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchRecipe();
  }, [slug]);

  const handleSaveRecipe = () => {
    setIsSaved(!isSaved);
    // TODO: Integrate with collections API
  };

  const handleSubmitReview = async () => {
    if (!userRating || !recipe) return;
    try {
      await api.createReview(recipe.id, userRating, reviewComment);
      setUserRating(0);
      setReviewComment('');
      setShowReviewForm(false);
      // Refresh recipe to update ratings
    } catch (err) {
      console.error('Error submitting review:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="text-center py-12">Loading recipe...</div>;
  if (error) return <div className="text-center py-12 text-red-600">{error}</div>;
  if (!recipe) return <div className="text-center py-12">Recipe not found</div>;

  const schemaMarkup = recipeSchema(recipe);
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Recipes', url: '/recipes' },
    { name: recipe.title, url: `/recipes/${recipe.slug}` },
  ]);

  return (
    <>
      <Script
        id="recipe-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-sm mb-6" aria-label="Breadcrumb">
          <a href="/" className="text-primary hover:underline">Home</a>
          <span className="text-gray-400">/</span>
          <a href="/recipes" className="text-primary hover:underline">Recipes</a>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">{recipe.title}</span>
        </nav>

        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div>
            {recipe.image_url && (
              <img
                src={recipe.image_url}
                alt={recipe.title}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{recipe.title}</h1>

            <div className="flex items-center gap-4 mb-6">
              <RatingStars rating={recipe.rating_avg} count={recipe.rating_count} />
              <span className="text-gray-600">•</span>
              <span className="text-gray-600">{recipe.views.toLocaleString()} views</span>
            </div>

            {recipe.description && (
              <p className="text-lg text-gray-700 mb-6">{recipe.description}</p>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded">
                <div className="text-sm text-gray-600">Prep Time</div>
                <div className="text-2xl font-bold">{formatTime(recipe.prep_time_minutes)}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <div className="text-sm text-gray-600">Cook Time</div>
                <div className="text-2xl font-bold">{formatTime(recipe.cook_time_minutes)}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <div className="text-sm text-gray-600">Difficulty</div>
                <div className="text-2xl font-bold">{recipe.difficulty_level}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <div className="text-sm text-gray-600">Servings</div>
                <div className="text-2xl font-bold">{recipe.servings}</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleSaveRecipe}
                className={`btn flex-1 ${isSaved ? 'btn-primary' : 'btn-outline'}`}
              >
                {isSaved ? '❤️ Saved' : '🤍 Save Recipe'}
              </button>
              <button onClick={handlePrint} className="btn btn-outline flex-1">
                🖨️ Print
              </button>
              <button
                onClick={() => navigator.share({ title: recipe.title, url: window.location.href })}
                className="btn btn-outline flex-1"
              >
                📤 Share
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Ingredients */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              {ingredients.length === 0 ? (
                <p className="text-gray-600">No ingredients listed</p>
              ) : (
                <ul className="space-y-3">
                  {ingredients.map((ing) => (
                    <li key={ing.id} className="flex gap-3 pb-3 border-b border-gray-200 last:border-0">
                      <input type="checkbox" className="mt-1" />
                      <div>
                        <div className="font-medium">{ing.ingredient_name}</div>
                        <div className="text-sm text-gray-600">
                          {ing.quantity} {ing.unit}
                        </div>
                        {ing.notes && <div className="text-xs text-gray-500 mt-1">{ing.notes}</div>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Instructions */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Instructions</h2>
            <div className="prose prose-sm max-w-none mb-8">
              <div dangerouslySetInnerHTML={{ __html: recipe.instructions }} />
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap mb-8">
              {recipe.cuisines?.map((cuisine: any) => (
                <a
                  key={cuisine.id}
                  href={`/cuisines/${cuisine.slug}`}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200"
                >
                  {cuisine.name}
                </a>
              ))}
              {recipe.dietary_tags?.map((tag: any) => (
                <a
                  key={tag.id}
                  href={`/dietary/${tag.slug}`}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200"
                >
                  {tag.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Reviews</h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="btn btn-primary"
            >
              ⭐ Write Review
            </button>
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <div className="card p-6 mb-6 bg-gray-50">
              <h3 className="font-bold mb-4">Share Your Review</h3>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Rating</label>
                <RatingStars
                  rating={userRating}
                  interactive={true}
                  onRate={setUserRating}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Comment</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your thoughts about this recipe..."
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <button onClick={handleSubmitReview} className="btn btn-primary">
                  Submit Review
                </button>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            <p className="text-gray-600">Loading reviews...</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          header, nav, .no-print {
            display: none !important;
          }
          .card {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </>
  );
}
