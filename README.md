# Global Recipe Platform

A production-ready recipe website designed to scale to 100,000+ recipes and compete with AllRecipes.

## Tech Stack

- **Frontend**: Next.js 14 + React 18 + TypeScript + Tailwind CSS
- **Backend**: Express + Node.js + TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **CDN**: Cloudflare (ready for deployment)
- **Deployment**: Docker + Docker Compose

## Project Structure

```
global-recipe-platform/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # Next.js app directory
│   ├── components/          # Reusable React components
│   ├── lib/                 # Utilities and API client
│   ├── styles/              # Global CSS and Tailwind config
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # Express API server
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── controllers/     # Business logic
│   │   ├── services/        # Data services
│   │   ├── models/          # Data models
│   │   └── server.ts        # Entry point
│   ├── schema.sql           # PostgreSQL schema
│   ├── scripts/             # Seed data and utilities
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml       # Docker Compose for local dev
└── README.md

```

## Features

### Content Coverage
- ✅ 60+ Cuisines (Italian, Thai, Indian, Mexican, etc.)
- ✅ 40+ Dietary Tags (Vegan, Gluten-Free, Keto, etc.)
- ✅ 80+ Occasions (Birthday, Holiday, Weeknight, etc.)
- ✅ Multiple Cooking Methods
- ✅ Seasonal Content

### Core Functionality
- 🍽️ Browse recipes by cuisine, occasion, or dietary preference
- ⭐ Rate and review recipes
- 📚 Create and manage recipe collections
- 🔍 Search recipes with advanced filters
- 📝 Blog posts and articles
- 👤 User accounts and profiles
- 🔐 JWT authentication

## Getting Started

### Prerequisites
- Node.js 20+ and npm
- Docker and Docker Compose
- PostgreSQL 16+ (if running without Docker)
- Redis (if running without Docker)

### Quick Start with Docker

1. Clone the repository:
```bash
git clone https://github.com/yourusername/global-recipe-platform.git
cd global-recipe-platform
```

2. Start all services:
```bash
docker-compose up
```

This will start:
- PostgreSQL database on `localhost:5432`
- Redis cache on `localhost:6379`
- Backend API on `http://localhost:3001`
- Frontend on `http://localhost:3000`

3. Visit `http://localhost:3000` in your browser

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials

5. Initialize database:
```bash
psql postgresql://recipe_user:recipe_pass@localhost:5432/recipe_db < schema.sql
```

6. Start development server:
```bash
npm run dev
```

Backend will run on `http://localhost:3001`

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
cp .env.example .env.local
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Database Schema

### Core Tables
- `users` - User accounts and profiles
- `recipes` - Recipe information
- `recipe_ingredients` - Recipe ingredient mappings
- `ingredients` - Ingredient master list
- `cuisines` - Cuisine categories (60+)
- `dietary_tags` - Dietary preferences (40+)
- `occasions` - Events and occasions (80+)
- `cooking_methods` - Preparation methods
- `seasons` - Seasonal information
- `reviews` - User reviews and ratings
- `collections` - User recipe collections
- `blog_posts` - Editorial content
- `blog_comments` - Blog engagement

See `backend/schema.sql` for full schema details.

## API Endpoints

### Recipes
- `GET /api/v1/recipes` - List all recipes (paginated)
- `GET /api/v1/recipes/:id` - Get recipe details
- `POST /api/v1/recipes` - Create new recipe (auth required)
- `GET /api/v1/recipes/search?q=term` - Search recipes

### Cuisines
- `GET /api/v1/cuisines` - List all cuisines
- `GET /api/v1/cuisines/:id` - Get cuisine details
- `GET /api/v1/cuisines/:id/recipes` - Get recipes by cuisine

### Categories
- `GET /api/v1/dietary-tags` - List dietary tags
- `GET /api/v1/occasions` - List occasions

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/logout` - User logout

### Users
- `GET /api/v1/users/:id` - Get user profile
- `PUT /api/v1/users/:id` - Update profile (auth required)

### Reviews & Collections
- `GET /api/v1/recipes/:id/reviews` - Get recipe reviews
- `POST /api/v1/reviews` - Create review (auth required)
- `GET /api/v1/users/:id/collections` - Get user collections
- `POST /api/v1/collections` - Create collection (auth required)

## Pages & Routes

### Public Routes
- `/` - Homepage
- `/recipes` - Recipe listing
- `/recipes/[slug]` - Recipe detail
- `/cuisines` - Browse cuisines
- `/cuisines/[slug]` - Cuisine recipes
- `/occasions` - Browse occasions
- `/occasions/[slug]` - Occasion recipes
- `/dietary/[slug]` - Dietary preference filter
- `/search` - Advanced search
- `/blog` - Blog listings
- `/blog/[slug]` - Blog post

### Auth Routes
- `/auth/login` - Login page
- `/auth/signup` - Registration
- `/auth/forgot-password` - Password reset

### Account Routes
- `/account` - User profile
- `/account/collections` - My collections
- `/account/reviews` - My reviews
- `/account/saved` - Saved recipes

## Development

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

### Docker Build

```bash
docker-compose build
docker-compose up -d
```

## Configuration

### Environment Variables

**Backend** (`.env`):
```
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://recipe_user:recipe_pass@localhost:5432/recipe_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```

**Frontend** (`.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

## Architecture

### Frontend Architecture
- Next.js 14 with App Router
- Server and Client components
- Tailwind CSS for styling
- API client abstraction for backend calls
- Type-safe with TypeScript

### Backend Architecture
- Express.js REST API
- PostgreSQL for data persistence
- Redis for caching
- JWT authentication
- Error handling and validation middleware
- Service layer for business logic

### Database
- Relational schema optimized for recipes
- Full-text search capabilities
- Proper indexes for common queries
- Cascading deletes for referential integrity

## Deployment Ready

The project is configured for easy deployment:
- Docker containerization
- Environment-based configuration
- Production-ready error handling
- Scalable architecture with caching
- CDN-ready static assets

## Data Seed

The project includes seed data for:
- 60 cuisines
- 40 dietary tags
- 80 occasions
- 20 cooking methods
- 16 seasons/months
- 50+ sample recipes (expandable to 500+)

To seed the database:
```bash
psql $DATABASE_URL -f backend/scripts/seed-recipes.sql
```

## Phase 1 Completion

✅ Complete PostgreSQL schema with 16 tables
✅ Next.js frontend with app directory structure
✅ Express REST API with core endpoints
✅ Docker setup for local development
✅ TypeScript types and interfaces
✅ Seed data scripts
✅ Environment configuration
✅ JWT authentication structure

## Next Phases

**Phase 2** - Enhanced Features
- Elasticsearch integration for advanced search
- User preferences and recommendations
- Recipe rating aggregation
- Advanced filtering and sorting

**Phase 3** - Performance & Scale
- Caching strategy optimization
- Database query optimization
- CDN integration
- Load testing and optimization

**Phase 4** - Community Features
- User ratings and reviews
- Social sharing
- Recipe comments
- User following system

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.
