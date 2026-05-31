import { Request, Response } from 'express';
import { blogService } from '../services/blogService';

export const blogController = {
  async getBlogPosts(req: Request, res: Response) {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { posts, total } = await blogService.getAllBlogPosts(limit, offset);

      res.json({
        success: true,
        data: posts,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch blog posts' });
    }
  },

  async getBlogPostBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const post = await blogService.getBlogPostBySlug(slug);

      if (!post) {
        return res.status(404).json({ success: false, error: 'Blog post not found' });
      }

      // Get comments
      const { comments } = await blogService.getBlogComments(post.id, 50, 0);

      res.json({
        success: true,
        data: {
          ...post,
          comments,
        },
      });
    } catch (error) {
      console.error('Error fetching blog post:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch blog post' });
    }
  },

  async getBlogComments(req: Request, res: Response) {
    try {
      const { postId } = req.params;
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
      const offset = parseInt(req.query.offset as string) || 0;

      const { comments, total } = await blogService.getBlogComments(postId, limit, offset);

      res.json({
        success: true,
        data: comments,
        pagination: {
          limit,
          offset,
          total,
        },
      });
    } catch (error) {
      console.error('Error fetching comments:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch comments' });
    }
  },

  async createBlogComment(req: Request, res: Response) {
    try {
      const { postId } = req.params;
      const { comment } = req.body;

      if (!comment || comment.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Comment is required' });
      }

      const newComment = await blogService.createBlogComment(
        postId,
        req.user?.id || null,
        comment
      );

      res.status(201).json({
        success: true,
        data: newComment,
      });
    } catch (error) {
      console.error('Error creating comment:', error);
      res.status(500).json({ success: false, error: 'Failed to create comment' });
    }
  },
};
