'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';
import { api } from '@/lib/api-client';
import { Recipe, Cuisine, DietaryTag, Occasion } from '@/lib/types';
import RecipeCard from '@/components/RecipeCard';
import { organizationSchema } from '@/lib/seo';

export default function Home() {
  const [featuredRecipes, setFeaturedRecipes] = useState<Recipe[]>([]);
  const [recentRecipes, setRecentRecipes] = useState<Recipe[]>([]);
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [dietaryTags, setDietaryTags] = useState<DietaryTag[]>([]);
  const [occasions, setOccasions] = useState<Occasion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, recent, cuisinesRes, tagsRes, occasionsRes] = await Promise.all([
          api.getRecipes(8),
          api.getRecipes(4),
          api.getCuisines(),
          api.getDietaryTags(),
          api.getOccasions(),
        ]);

        setFeaturedRecipes(featured.data.data);
        setRecentRecipes(recent.data.data);
        setCuisines(cuisinesRes.data.data.slice(0, 8));
        setDietaryTags(tagsRes.data.data.slice(0, 8));
        setOccasions(occasionsRes.data.data.slice(0, 8));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const schemaMarkup = organizationSchema();

  return (
    <>
      <Script
        id="org-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-primary text-white py-16 mb-12 rounded-lg">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">
            Discover Recipes from Around the World
          </h1>
          <p className="text-xl mb-8 opacity-90">
            100,000+ recipes, 60+ cuisines, endless inspiration
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/recipes" className="btn bg-white text-primary hover:bg-gray-100">
              Browse All Recipes
            </a>
            <a href="/search" className="btn bg-accent text-black hover:opacity-90">
              Advanced Search
            </a>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Recipes</h2>
          <a href="/recipes" className="text-primary hover:underline">
            View All →
          </a>
        </div>
        {loading ? (
          <p className="text-center text-gray-600">Loading recipes...</p>
        ) : (
          <div className="recipe-grid">
            {featuredRecipes.map((recipe, idx) => (
              <div key={recipe.id} className={idx === 0 ? 'lg:col-span-2' : ''}>
                <RecipeCard recipe={recipe} featured={idx === 0} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick Filters - Cuisines */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Popular Cuisines</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {cuisines.map((cuisine) => (
            <a
              key={cuisine.id}
              href={`/cuisines/${cuisine.slug}`}
              className="card p-4 text-center hover:shadow-lg transition cursor-pointer"
            >
              <div className="text-3xl mb-2">🍽️</div>
              <h3 className="font-bold text-sm">{cuisine.name}</h3>
            </a>
          ))}
        </div>
      </section>

      {/* Dietary Preferences */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Dietary Preferences</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {dietaryTags.map((tag) => (
            <a
              key={tag.id}
              href={`/dietary/${tag.slug}`}
              className="card p-4 hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="font-bold">{tag.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{tag.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Cooking for Occasions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {occasions.map((occasion) => (
            <a
              key={occasion.id}
              href={`/occasions/${occasion.slug}`}
              className="card p-4 text-center hover:shadow-lg transition cursor-pointer group"
            >
              <div className="text-4xl mb-2 group-hover:scale-110 transition">📅</div>
              <h3 className="font-bold text-sm">{occasion.name}</h3>
            </a>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent bg-opacity-10 p-12 rounded-lg text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">Can't Decide What to Cook?</h2>
        <p className="text-xl text-gray-700 mb-6">
          Search by cuisine, dietary preference, cooking time, and more
        </p>
        <a href="/search" className="btn btn-primary btn-lg">
          Start Exploring →
        </a>
      </section>

      {/* Recent Recipes Preview */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Recently Added</h2>
        <div className="recipe-grid">
          {recentRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </>
  );
}
