'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api-client';

export default function CollectionsPage() {
  const router = useRouter();
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newCollection, setNewCollection] = useState({ name: '', description: '', is_public: false });

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      router.push('/auth/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.getMyProfile();
        setUserId(response.data.data.id);
        fetchCollections(response.data.data.id);
      } catch (error) {
        console.error('Error:', error);
        router.push('/auth/login');
      }
    };

    fetchProfile();
  }, [router]);

  const fetchCollections = async (userId: string) => {
    try {
      const response = await api.getUserCollections(userId);
      setCollections(response.data.data);
    } catch (error) {
      console.error('Error fetching collections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCollection = async () => {
    try {
      await api.createCollection(newCollection.name, newCollection.description, newCollection.is_public);
      setNewCollection({ name: '', description: '', is_public: false });
      setShowNewForm(false);
      if (userId) fetchCollections(userId);
    } catch (error) {
      console.error('Error creating collection:', error);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Collections</h1>
        <button onClick={() => setShowNewForm(true)} className="btn btn-primary">
          + New Collection
        </button>
      </div>

      {/* New Collection Form */}
      {showNewForm && (
        <div className="card p-6 mb-6 bg-gray-50">
          <h2 className="font-bold mb-4">Create New Collection</h2>
          <input
            type="text"
            placeholder="Collection name"
            value={newCollection.name}
            onChange={(e) => setNewCollection({ ...newCollection, name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            placeholder="Description (optional)"
            value={newCollection.description}
            onChange={(e) => setNewCollection({ ...newCollection, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />
          <div className="mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newCollection.is_public}
                onChange={(e) => setNewCollection({ ...newCollection, is_public: e.target.checked })}
              />
              Make public
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={handleCreateCollection} className="btn btn-primary">
              Create Collection
            </button>
            <button onClick={() => setShowNewForm(false)} className="btn btn-outline">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Collections List */}
      {collections.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No collections yet. Create one to save your favorite recipes!</p>
          <button onClick={() => setShowNewForm(true)} className="btn btn-primary">
            Create Your First Collection
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {collections.map((collection) => (
            <a
              key={collection.id}
              href={`/collections/${collection.id}`}
              className="card p-6 hover:shadow-lg transition cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold">{collection.name}</h2>
                {collection.is_public && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Public</span>
                )}
              </div>
              <p className="text-gray-600 mb-3">{collection.description}</p>
              <p className="text-sm text-gray-500">
                {collection.recipe_count} recipe{collection.recipe_count !== 1 ? 's' : ''}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
