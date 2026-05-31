'use client';

import Link from 'next/link';
import { Recipe } from '@/lib/types';
import { formatTime } from '@/lib/utils';

interface RecipeCardProps {
  recipe: Recipe;
  featured?: boolean;
}

export default function RecipeCard({ recipe, featured = false }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.slug}`}>
      <article className={`card overflow-hidden hover:shadow-xl transition-all cursor-pointer ${featured ? 'lg:col-span-2' : ''}`}>
        {recipe.image_url && (
          <div className="relative overflow-hidden bg-gray-200 h-48">
            <img
              src={recipe.image_url}
              alt={recipe.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {recipe.featured && (
              <div className="absolute top-2 right-2 bg-accent text-black px-3 py-1 rounded-full text-sm font-bold">
                Featured
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <div className="text-white text-sm font-semibold">{recipe.servings} servings</div>
            </div>
          </div>
        )}
        <div className="p-4">
          <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-primary transition">
            {recipe.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {recipe.description || 'No description'}
          </p>

          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500 font-bold">★ {recipe.rating_avg.toFixed(1)}</span>
              <span className="text-gray-500 text-xs">({recipe.rating_count})</span>
            </div>
            <span className="text-gray-500 text-xs px-2 py-1 bg-gray-100 rounded">
              {recipe.difficulty_level}
            </span>
          </div>

          <div className="flex gap-2 text-xs text-gray-600">
            {recipe.prep_time_minutes && (
              <div className="flex items-center gap-1">
                <span>⏱️</span>
                <span>{formatTime(recipe.prep_time_minutes)}</span>
              </div>
            )}
            {recipe.cook_time_minutes && (
              <div className="flex items-center gap-1">
                <span>🔥</span>
                <span>{formatTime(recipe.cook_time_minutes)}</span>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
