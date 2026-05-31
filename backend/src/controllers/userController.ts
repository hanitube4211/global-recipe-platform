import { Request, Response } from 'express';
import { userService } from '../services/userService';

export const userController = {
  async getUserProfile(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const user = await userService.getUserById(userId);

      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch user' });
    }
  },

  async updateUserProfile(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { first_name, last_name, bio, avatar_url } = req.body;

      // Verify user is updating their own profile
      if (req.user?.id !== userId) {
        return res.status(403).json({ success: false, error: 'Unauthorized' });
      }

      const user = await userService.updateUser(userId, {
        first_name,
        last_name,
        bio,
        avatar_url,
      } as any);

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ success: false, error: 'Failed to update user' });
    }
  },

  async getMyProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const user = await userService.getUserById(req.user.id);

      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch profile' });
    }
  },
};
