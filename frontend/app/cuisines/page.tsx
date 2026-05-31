'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api-client';
import { Cuisine } from '@/lib/types';

export default function CuisinesPage() {
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCuisines = async () => {
      try {
        const response = await api.getCuisines();
        setCuisines(response.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCuisines();
  }, []);

  if (loading) return <div className="text-center py-12">Loading cuisines...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Cuisines</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {cuisines.map((cuisine) => (
          <a
            key={cuisine.id}
            href={`/cuisines/${cuisine.slug}`}
            className="card p-6 text-center hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold">{cuisine.name}</h3>
            <p className="text-gray-600 text-sm">{cuisine.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
