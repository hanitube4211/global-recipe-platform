'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Script from 'next/script';
import { api } from '@/lib/api-client';
import { formatDate } from '@/lib/utils';
import { blogPostSchema } from '@/lib/seo';

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.getBlogPost(slug);
        setPost(response.data.data);
        setComments(response.data.data.comments || []);
      } catch (err) {
        setError('Blog post not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchPost();
  }, [slug]);

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !post) return;

    setSubmittingComment(true);
    try {
      await api.createBlogComment(post.id, newComment);
      setNewComment('');
      // Refresh comments
      const response = await api.getBlogPost(slug);
      setComments(response.data.data.comments || []);
    } catch (err) {
      console.error('Error submitting comment:', err);
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading blog post...</div>;
  if (error) return <div className="text-center py-12 text-red-600">{error}</div>;
  if (!post) return <div className="text-center py-12">Blog post not found</div>;

  const schemaMarkup = blogPostSchema({
    ...post,
    author: post.first_name ? `${post.first_name} ${post.last_name}` : 'Global Recipe Platform',
  });

  return (
    <>
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <article className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-sm mb-6" aria-label="Breadcrumb">
          <a href="/" className="text-primary hover:underline">Home</a>
          <span className="text-gray-400">/</span>
          <a href="/blog" className="text-primary hover:underline">Blog</a>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-6">
            <time dateTime={post.published_at}>
              Published {formatDate(post.published_at)}
            </time>
            {post.updated_at !== post.published_at && (
              <>
                <span>•</span>
                <time dateTime={post.updated_at}>
                  Updated {formatDate(post.updated_at)}
                </time>
              </>
            )}
            {post.first_name && (
              <>
                <span>•</span>
                <span>By {post.first_name} {post.last_name}</span>
              </>
            )}
          </div>

          {post.featured_image_url && (
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg mb-6"
            />
          )}
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Comments Section */}
        <section className="border-t border-gray-300 pt-8">
          <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

          {/* Comment Form */}
          <div className="card p-6 mb-8 bg-gray-50">
            <h3 className="font-bold mb-4">Leave a Comment</h3>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary mb-4"
              rows={4}
            />
            <button
              onClick={handleSubmitComment}
              disabled={!newComment.trim() || submittingComment}
              className="btn btn-primary disabled:opacity-50"
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.length === 0 ? (
              <p className="text-gray-600">No comments yet. Be the first to comment!</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="card p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold">
                        {comment.first_name} {comment.last_name}
                      </h4>
                      <time dateTime={comment.created_at} className="text-xs text-gray-600">
                        {formatDate(comment.created_at)}
                      </time>
                    </div>
                  </div>
                  <p className="text-gray-700">{comment.comment}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </article>
    </>
  );
}
