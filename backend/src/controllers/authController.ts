import { Request, Response } from 'express';
import { userService } from '../services/userService';

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const { email, password, first_name, last_name } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Email and password are required' });
      }

      if (password.length < 6) {
        return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
      }

      // Check if user exists
      const existingUser = await userService.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ success: false, error: 'Email already registered' });
      }

      // Create user
      const user = await userService.createUser(email, password, first_name, last_name);
      const token = await userService.generateToken(user.id, user.email);

      res.status(201).json({
        success: true,
        data: {
          user,
          token,
        },
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ success: false, error: 'Registration failed' });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Email and password are required' });
      }

      const result = await userService.login(email, password);

      if (!result) {
        return res.status(401).json({ success: false, error: 'Invalid email or password' });
      }

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ success: false, error: 'Login failed' });
    }
  },

  async logout(req: Request, res: Response) {
    try {
      // Logout is handled on the client by removing the token
      res.json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json({ success: false, error: 'Logout failed' });
    }
  },
};
