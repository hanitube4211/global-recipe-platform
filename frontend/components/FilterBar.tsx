'use client';

import { useState } from 'react';
import { Cuisine, DietaryTag, Occasion } from '@/lib/types';

interface FilterBarProps {
  cuisines: Cuisine[];
  dietaryTags: DietaryTag[];
  occasions: Occasion[];
  onFilter: (filters: FilterOptions) => void;
}

export interface FilterOptions {
  search: string;
  cuisine?: string;
  dietaryTag?: string;
  occasion?: string;
  prepTime?: number;
  difficulty?: string;
}

export default function FilterBar({
  cuisines,
  dietaryTags,
  occasions,
  onFilter,
}: FilterBarProps) {
  const [filters, setFilters] = useState<FilterOptions>({ search: '' });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg mb-8">
      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="search"
          placeholder="Search recipes..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Quick Filters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {cuisines.slice(0, 4).map((cuisine) => (
          <button
            key={cuisine.id}
            onClick={() => handleChange('cuisine', filters.cuisine === cuisine.id ? undefined : cuisine.id)}
            className={`px-3 py-2 rounded text-sm font-medium transition ${
              filters.cuisine === cuisine.id
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            {cuisine.name}
          </button>
        ))}
      </div>

      {/* Advanced Filters Toggle */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-primary hover:underline text-sm font-medium"
      >
        {showAdvanced ? '▼ Hide Advanced' : '▶ Show Advanced Filters'}
      </button>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="mt-4 pt-4 border-t border-gray-300 space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Cuisine Filter */}
            <div>
              <label className="block text-sm font-bold mb-2">Cuisine</label>
              <select
                value={filters.cuisine || ''}
                onChange={(e) => handleChange('cuisine', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Cuisines</option>
                {cuisines.map((cuisine) => (
                  <option key={cuisine.id} value={cuisine.id}>
                    {cuisine.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Dietary Tag Filter */}
            <div>
              <label className="block text-sm font-bold mb-2">Dietary</label>
              <select
                value={filters.dietaryTag || ''}
                onChange={(e) => handleChange('dietaryTag', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Diets</option>
                {dietaryTags.map((tag) => (
                  <option key={tag.id} value={tag.id}>
                    {tag.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Occasion Filter */}
            <div>
              <label className="block text-sm font-bold mb-2">Occasion</label>
              <select
                value={filters.occasion || ''}
                onChange={(e) => handleChange('occasion', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Occasions</option>
                {occasions.map((occasion) => (
                  <option key={occasion.id} value={occasion.id}>
                    {occasion.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-bold mb-2">Difficulty</label>
              <select
                value={filters.difficulty || ''}
                onChange={(e) => handleChange('difficulty', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setFilters({ search: '' });
              onFilter({ search: '' });
            }}
            className="btn btn-outline text-sm"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
