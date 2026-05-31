'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api-client';
import { BlogPost } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.getBlogPosts(10, page * 10);
        setPosts(response.data.data);
        setTotal(response.data.pagination.total);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [page]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">Recipes & Tips Blog</h1>
        <p className="text-xl text-gray-600">
          Expert cooking tips, recipe guides, and food stories
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading blog posts...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-gray-600">No blog posts yet.</p>
      ) : (
        <>
          <div className="space-y-8 mb-12">
            {posts.map((post) => (
              <article key={post.id} className="card overflow-hidden hover:shadow-lg transition">
                <div className="md:flex">
                  {post.featured_image_url && (
                    <img
                      src={post.featured_image_url}
                      alt={post.title}
                      className="w-full md:w-48 h-48 object-cover"
                    />
                  )}
                  <div className="p-6 flex-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <time dateTime={post.published_at}>
                        {formatDate(post.published_at)}
                      </time>
                      {post.first_name && (
                        <>
                          <span>•</span>
                          <span>By {post.first_name} {post.last_name}</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-primary transition"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="text-primary hover:underline">
                      Read more →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-4 items-center">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="btn btn-outline disabled:opacity-50"
            >
              ← Previous
            </button>
            <span className="text-gray-600">
              Page {page + 1} of {Math.ceil(total / 10)}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= Math.ceil(total / 10) - 1}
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
