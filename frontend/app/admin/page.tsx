'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api-client';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total_recipes: 0,
    total_users: 0,
    total_reviews: 0,
    total_collections: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch recipes to get count
        const recipesRes = await api.getRecipes(1);
        const cuisinesRes = await api.getCuisines();
        const tagsRes = await api.getDietaryTags();

        setStats({
          total_recipes: recipesRes.data.pagination.total,
          total_users: 0, // Would need admin API
          total_reviews: 0, // Would need admin API
          total_collections: 0, // Would need admin API
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-bold mb-2">Total Recipes</h3>
          <p className="text-3xl font-bold">{stats.total_recipes.toLocaleString()}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-bold mb-2">Total Users</h3>
          <p className="text-3xl font-bold">{stats.total_users}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-bold mb-2">Total Reviews</h3>
          <p className="text-3xl font-bold">{stats.total_reviews}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-bold mb-2">Collections Created</h3>
          <p className="text-3xl font-bold">{stats.total_collections}</p>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Content Management</h2>
          <div className="space-y-2">
            <button className="w-full btn btn-outline text-left">
              📝 Manage Recipes
            </button>
            <button className="w-full btn btn-outline text-left">
              📚 Manage Blog Posts
            </button>
            <button className="w-full btn btn-outline text-left">
              🏷️ Manage Categories
            </button>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">User Management</h2>
          <div className="space-y-2">
            <button className="w-full btn btn-outline text-left">
              👥 Manage Users
            </button>
            <button className="w-full btn btn-outline text-left">
              ⭐ Moderate Reviews
            </button>
            <button className="w-full btn btn-outline text-left">
              🚫 Ban Users
            </button>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Analytics</h2>
          <div className="space-y-2">
            <button className="w-full btn btn-outline text-left">
              📊 View Analytics
            </button>
            <button className="w-full btn btn-outline text-left">
              📈 Traffic Stats
            </button>
            <button className="w-full btn btn-outline text-left">
              🔍 Search Analytics
            </button>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Settings</h2>
          <div className="space-y-2">
            <button className="w-full btn btn-outline text-left">
              ⚙️ Site Settings
            </button>
            <button className="w-full btn btn-outline text-left">
              🔐 Security Settings
            </button>
            <button className="w-full btn btn-outline text-left">
              📧 Email Templates
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6 mt-12">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <p className="text-gray-600">Activity logs and recent changes would appear here</p>
      </div>
    </div>
  );
}
