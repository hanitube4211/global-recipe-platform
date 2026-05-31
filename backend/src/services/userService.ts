import { query } from '../config/database';
import { User } from '../types';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { v4 as uuidv4 } from 'uuid';

export const userService = {
  async getUserById(id: string): Promise<User | null> {
    const result = await query('SELECT id, email, first_name, last_name, bio, avatar_url, created_at, updated_at FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async getUserByEmail(email: string): Promise<any | null> {
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) return null;
    return result.rows[0];
  },

  async createUser(email: string, password: string, firstName?: string, lastName?: string): Promise<User> {
    const id = uuidv4();
    const passwordHash = await bcrypt.hash(password, 10);

    const result = await query(
      `INSERT INTO users (id, email, password_hash, first_name, last_name)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, first_name, last_name, bio, avatar_url, created_at, updated_at`,
      [id, email, passwordHash, firstName || null, lastName || null]
    );

    return result.rows[0];
  },

  async verifyPassword(passwordHash: string, password: string): Promise<boolean> {
    return bcrypt.compare(password, passwordHash);
  },

  async generateToken(userId: string, email: string): Promise<string> {
    return jwt.sign({ id: userId, email }, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN,
    });
  },

  async updateUser(userId: string, data: Partial<User>): Promise<User> {
    const { first_name, last_name, bio, avatar_url } = data;

    const result = await query(
      `UPDATE users
       SET first_name = COALESCE($2, first_name),
           last_name = COALESCE($3, last_name),
           bio = COALESCE($4, bio),
           avatar_url = COALESCE($5, avatar_url),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING id, email, first_name, last_name, bio, avatar_url, created_at, updated_at`,
      [userId, first_name, last_name, bio, avatar_url]
    );

    return result.rows[0];
  },

  async login(email: string, password: string): Promise<{ user: User; token: string } | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;

    const isPasswordValid = await this.verifyPassword(user.password_hash, password);
    if (!isPasswordValid) return null;

    const token = await this.generateToken(user.id, user.email);

    // Remove password from returned user object
    const { password_hash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  },
};
