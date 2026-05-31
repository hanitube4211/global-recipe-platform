'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api-client';
import { Recipe, Cuisine, DietaryTag, Occasion } from '@/lib/types';
import RecipeCard from '@/components/RecipeCard';
import FilterBar, { FilterOptions } from '@/components/FilterBar';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [dietaryTags, setDietaryTags] = useState<DietaryTag[]>([]);
  const [occasions, setOccasions] = useState<Occasion[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    search: searchParams.get('q') || '',
  });
  const [page, setPage] = useState(0);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const [c, d, o] = await Promise.all([
          api.getCuisines(),
          api.getDietaryTags(),
          api.getOccasions(),
        ]);
        setCuisines(c.data.data);
        setDietaryTags(d.data.data);
        setOccasions(o.data.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        let response;
        const limit = 20;
        const offset = page * limit;

        if (filters.search) {
          response = await api.searchRecipes(filters.search, limit, offset);
        } else {
          response = await api.getRecipes(limit, offset);
        }

        setRecipes(response.data.data);
        setTotal(response.data.pagination.total);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [filters, page]);

  const handleFilter = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    setPage(0);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Recipe Search</h1>
        <p className="text-gray-600">
          Found {total} recipe{total !== 1 ? 's' : ''}
        </p>
      </div>

      <FilterBar
        cuisines={cuisines}
        dietaryTags={dietaryTags}
        occasions={occasions}
        onFilter={handleFilter}
      />

      {loading ? (
        <div className="text-center py-12">Loading recipes...</div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No recipes found matching your criteria.</p>
          <a href="/search" className="btn btn-primary">
            Clear Filters
          </a>
        </div>
      ) : (
        <>
          <div className="recipe-grid mb-12">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-4 items-center mb-8">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="btn btn-outline disabled:opacity-50"
            >
              ← Previous
            </button>
            <span className="text-gray-600">
              Page {page + 1} of {Math.ceil(total / 20)}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= Math.ceil(total / 20) - 1}
              className="btn btn-outline disabled:opacity-50"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
