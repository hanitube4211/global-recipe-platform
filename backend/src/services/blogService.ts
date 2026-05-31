import { query } from '../config/database';
import { BlogPost } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const blogService = {
  async getAllBlogPosts(limit: number = 10, offset: number = 0): Promise<{ posts: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM blog_posts WHERE published = true');
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT bp.*, u.email, u.first_name, u.last_name
       FROM blog_posts bp
       LEFT JOIN users u ON bp.author_id = u.id
       WHERE bp.published = true
       ORDER BY bp.published_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    return { posts: result.rows, total };
  },

  async getBlogPostBySlug(slug: string): Promise<any | null> {
    const result = await query(
      `SELECT bp.*, u.email, u.first_name, u.last_name
       FROM blog_posts bp
       LEFT JOIN users u ON bp.author_id = u.id
       WHERE bp.slug = $1 AND bp.published = true`,
      [slug]
    );

    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getBlogPostById(id: string): Promise<BlogPost | null> {
    const result = await query('SELECT * FROM blog_posts WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async createBlogPost(
    title: string,
    slug: string,
    content: string,
    authorId: string,
    excerpt?: string,
    featuredImageUrl?: string
  ): Promise<BlogPost> {
    const id = uuidv4();

    const result = await query(
      `INSERT INTO blog_posts (id, title, slug, content, excerpt, author_id, featured_image_url, published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, false, null)
       RETURNING id, title, slug, content, excerpt, author_id, featured_image_url, published, published_at, created_at, updated_at`,
      [id, title, slug, content, excerpt || null, authorId, featuredImageUrl || null]
    );

    return result.rows[0];
  },

  async publishBlogPost(postId: string): Promise<BlogPost> {
    const result = await query(
      `UPDATE blog_posts
       SET published = true, published_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING id, title, slug, content, excerpt, author_id, featured_image_url, published, published_at, created_at, updated_at`,
      [postId]
    );

    return result.rows[0];
  },

  async getBlogComments(postId: string, limit: number = 20, offset: number = 0): Promise<{ comments: any[]; total: number }> {
    const countResult = await query('SELECT COUNT(*) FROM blog_comments WHERE blog_post_id = $1', [postId]);
    const total = parseInt(countResult.rows[0].count, 10);

    const result = await query(
      `SELECT bc.*, u.email, u.first_name, u.last_name
       FROM blog_comments bc
       LEFT JOIN users u ON bc.user_id = u.id
       WHERE bc.blog_post_id = $1
       ORDER BY bc.created_at DESC LIMIT $2 OFFSET $3`,
      [postId, limit, offset]
    );

    return { comments: result.rows, total };
  },

  async createBlogComment(postId: string, userId: string | null, comment: string): Promise<any> {
    const id = uuidv4();

    const result = await query(
      `INSERT INTO blog_comments (id, blog_post_id, user_id, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING id, blog_post_id, user_id, comment, created_at, updated_at`,
      [id, postId, userId || null, comment]
    );

    return result.rows[0];
  },
};
