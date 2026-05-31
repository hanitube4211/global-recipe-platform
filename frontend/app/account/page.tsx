'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api-client';
import { User } from '@/lib/types';

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    bio: '',
    avatar_url: '',
  });

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      router.push('/auth/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.getMyProfile();
        setUser(response.data.data);
        setFormData({
          first_name: response.data.data.first_name || '',
          last_name: response.data.data.last_name || '',
          bio: response.data.data.bio || '',
          avatar_url: response.data.data.avatar_url || '',
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
        router.push('/auth/login');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleSaveProfile = async () => {
    if (!user) return;
    try {
      await api.updateProfile(user.id, formData);
      setUser({ ...user, ...formData });
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!user) return <div className="text-center py-12">Please log in</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="card p-8 mb-6">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold">Profile</h2>
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn btn-primary">
              Edit Profile
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">First Name</label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Last Name</label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                rows={4}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleSaveProfile} className="btn btn-primary">
                Save Changes
              </button>
              <button onClick={() => setEditing(false)} className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <p className="text-lg">{user.email}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <p className="text-lg">
                {user.first_name} {user.last_name}
              </p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Bio</label>
              <p className="text-lg">{user.bio || 'No bio provided'}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Member Since</label>
              <p className="text-lg">{new Date(user.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <a href="/account/collections" className="card p-6 hover:shadow-lg transition">
          <h3 className="text-lg font-bold mb-2">📚 My Collections</h3>
          <p className="text-gray-600">View and manage your recipe collections</p>
        </a>
        <a href="/account/reviews" className="card p-6 hover:shadow-lg transition">
          <h3 className="text-lg font-bold mb-2">⭐ My Reviews</h3>
          <p className="text-gray-600">View your recipe reviews and ratings</p>
        </a>
      </div>

      {/* Logout */}
      <div className="card p-6">
        <button onClick={handleLogout} className="btn btn-outline w-full">
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
