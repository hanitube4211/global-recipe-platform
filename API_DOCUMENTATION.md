# Global Recipe Platform - API Documentation

Complete API reference for all endpoints. Base URL: `http://localhost:3001/api/v1`

## Table of Contents
- [Authentication](#authentication)
- [Recipes](#recipes)
- [Categories](#categories)
- [Users](#users)
- [Reviews](#reviews)
- [Collections](#collections)
- [Blog](#blog)

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Register User
**POST** `/auth/register`

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "created_at": "2024-01-01T00:00:00Z"
    },
    "token": "jwt_token_here"
  }
}
```

### Login User
**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe"
    },
    "token": "jwt_token_here"
  }
}
```

### Logout User
**POST** `/auth/logout` (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Recipes

### Get All Recipes
**GET** `/recipes?limit=20&offset=0`

**Query Parameters:**
- `limit` (default: 20, max: 100) - Number of recipes per page
- `offset` (default: 0) - Number of recipes to skip

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Pasta Carbonara",
      "slug": "pasta-carbonara",
      "description": "Classic Italian pasta...",
      "prep_time_minutes": 10,
      "cook_time_minutes": 20,
      "servings": 4,
      "difficulty_level": "Easy",
      "rating_avg": 4.8,
      "rating_count": 245,
      "views": 1000,
      "featured": true
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 500
  }
}
```

### Get Single Recipe
**GET** `/recipes/:slug`

Example: `/recipes/pasta-carbonara`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Pasta Carbonara",
    "slug": "pasta-carbonara",
    "description": "Classic Italian pasta...",
    "instructions": "Cook pasta. Fry bacon...",
    "prep_time_minutes": 10,
    "cook_time_minutes": 20,
    "servings": 4,
    "difficulty_level": "Easy",
    "rating_avg": 4.8,
    "rating_count": 245,
    "featured": true,
    "ingredients": [
      {
        "id": "uuid",
        "ingredient_name": "Pasta",
        "quantity": 1,
        "unit": "lb",
        "notes": "spaghetti"
      }
    ],
    "cuisines": [
      {
        "id": "uuid",
        "name": "Italian",
        "slug": "italian"
      }
    ],
    "dietary_tags": [],
    "occasions": []
  }
}
```

### Search Recipes
**GET** `/recipes/search?q=pasta&limit=20&offset=0`

**Query Parameters:**
- `q` (required) - Search query (min 2 characters)
- `limit` (default: 20, max: 100)
- `offset` (default: 0)

**Response (200):** Same as "Get All Recipes"

### Get Featured Recipes
**GET** `/recipes/featured?limit=10`

**Response (200):** Same as "Get All Recipes"

### Get Recipes by Cuisine
**GET** `/recipes/cuisine/:cuisineId?limit=20&offset=0`

**Response (200):** Same as "Get All Recipes"

### Get Recipes by Dietary Tag
**GET** `/recipes/dietary-tag/:tagId?limit=20&offset=0`

**Response (200):** Same as "Get All Recipes"

### Get Recipes by Occasion
**GET** `/recipes/occasion/:occasionId?limit=20&offset=0`

**Response (200):** Same as "Get All Recipes"

## Categories

### Get All Cuisines
**GET** `/categories/cuisines`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Italian",
      "slug": "italian",
      "description": "Traditional Italian cuisine from across Italy"
    }
  ]
}
```

### Get Single Cuisine
**GET** `/categories/cuisines/:slug`

Example: `/categories/cuisines/italian`

**Response (200):** Same as "Get All Cuisines" (single item)

### Get All Dietary Tags
**GET** `/categories/dietary-tags`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Vegan",
      "slug": "vegan",
      "description": "No animal products or byproducts"
    }
  ]
}
```

### Get Single Dietary Tag
**GET** `/categories/dietary-tags/:slug`

Example: `/categories/dietary-tags/vegan`

### Get All Occasions
**GET** `/categories/occasions`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Birthday Party",
      "slug": "birthday-party",
      "category": "Event",
      "description": "Celebrate someone's birthday"
    }
  ]
}
```

### Get Single Occasion
**GET** `/categories/occasions/:slug`

Example: `/categories/occasions/birthday-party`

### Get Occasions by Category
**GET** `/categories/occasions/category/:category`

Example: `/categories/occasions/category/Holiday`

## Users

### Get Current User Profile
**GET** `/users/me` (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "bio": "Food lover",
    "avatar_url": "https://...",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### Get User Profile
**GET** `/users/:userId`

**Response (200):** Same as "Get Current User Profile"

### Update User Profile
**PUT** `/users/:userId` (requires authentication)

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "bio": "Food lover and baker",
  "avatar_url": "https://example.com/avatar.jpg"
}
```

**Response (200):** Same as "Get Current User Profile"

## Reviews

### Get Recipe Reviews
**GET** `/reviews/recipe/:recipeId?limit=20&offset=0`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "recipe_id": "uuid",
      "user_id": "uuid",
      "rating": 5,
      "comment": "Amazing recipe!",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 10
  }
}
```

### Create Review
**POST** `/reviews` (requires authentication)

```json
{
  "recipe_id": "uuid",
  "rating": 5,
  "comment": "Amazing recipe!"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "recipe_id": "uuid",
    "user_id": "uuid",
    "rating": 5,
    "comment": "Amazing recipe!",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Get User Reviews
**GET** `/reviews/user/:userId?limit=20&offset=0`

**Response (200):** Same as "Get Recipe Reviews"

### Delete Review
**DELETE** `/reviews/:reviewId` (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "message": "Review deleted successfully"
}
```

## Collections

### Get User Collections
**GET** `/collections/user/:userId?limit=20&offset=0`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "name": "Weeknight Dinners",
      "description": "Quick recipes for busy nights",
      "is_public": false,
      "recipe_count": 15,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 5
  }
}
```

### Create Collection
**POST** `/collections` (requires authentication)

```json
{
  "name": "Weeknight Dinners",
  "description": "Quick recipes for busy nights",
  "is_public": false
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "name": "Weeknight Dinners",
    "description": "Quick recipes for busy nights",
    "is_public": false,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Get Collection Recipes
**GET** `/collections/:collectionId/recipes?limit=20&offset=0`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Pasta Carbonara",
      "slug": "pasta-carbonara",
      "rating_avg": 4.8
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 15
  }
}
```

### Add Recipe to Collection
**POST** `/collections/:collectionId/recipes` (requires authentication)

```json
{
  "recipe_id": "uuid"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Recipe added to collection"
}
```

### Remove Recipe from Collection
**DELETE** `/collections/:collectionId/recipes/:recipeId` (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "message": "Recipe removed from collection"
}
```

### Update Collection
**PUT** `/collections/:collectionId` (requires authentication)

```json
{
  "name": "Weeknight Favorites",
  "description": "Updated description",
  "is_public": true
}
```

**Response (200):** Same as "Create Collection"

### Delete Collection
**DELETE** `/collections/:collectionId` (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "message": "Collection deleted successfully"
}
```

## Blog

### Get All Blog Posts
**GET** `/blog?limit=10&offset=0`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "10 Easy Pasta Recipes",
      "slug": "10-easy-pasta-recipes",
      "excerpt": "Learn how to make pasta...",
      "featured_image_url": "https://...",
      "published": true,
      "published_at": "2024-01-01T00:00:00Z",
      "first_name": "Jane",
      "last_name": "Smith"
    }
  ],
  "pagination": {
    "limit": 10,
    "offset": 0,
    "total": 100
  }
}
```

### Get Single Blog Post
**GET** `/blog/:slug`

Example: `/blog/10-easy-pasta-recipes`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "10 Easy Pasta Recipes",
    "slug": "10-easy-pasta-recipes",
    "content": "Full markdown content...",
    "excerpt": "Learn how to make pasta...",
    "featured_image_url": "https://...",
    "published": true,
    "published_at": "2024-01-01T00:00:00Z",
    "first_name": "Jane",
    "last_name": "Smith",
    "comments": [
      {
        "id": "uuid",
        "comment": "Great article!",
        "first_name": "John",
        "last_name": "Doe",
        "created_at": "2024-01-02T00:00:00Z"
      }
    ]
  }
}
```

### Get Blog Post Comments
**GET** `/blog/:postId/comments?limit=20&offset=0`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "blog_post_id": "uuid",
      "user_id": "uuid",
      "comment": "Great article!",
      "first_name": "John",
      "last_name": "Doe",
      "created_at": "2024-01-02T00:00:00Z"
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 5
  }
}
```

### Create Blog Comment
**POST** `/blog/:postId/comments`

```json
{
  "comment": "Great article! Thanks for sharing."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "blog_post_id": "uuid",
    "user_id": "uuid",
    "comment": "Great article! Thanks for sharing.",
    "created_at": "2024-01-02T00:00:00Z"
  }
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### Common Error Codes

| Status | Error | Meaning |
|--------|-------|---------|
| 400 | Bad Request | Invalid request data or parameters |
| 401 | Unauthorized | Authentication required or invalid token |
| 403 | Forbidden | Authenticated but lacking permission |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

## Rate Limiting

Currently no rate limiting. Future versions will implement:
- 100 requests per minute for authenticated users
- 30 requests per minute for unauthenticated users

## Pagination

All list endpoints support pagination:
- `limit`: Number of items per page (default: 20, max: 100)
- `offset`: Number of items to skip (default: 0)

Response includes pagination metadata:
```json
{
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 500
  }
}
```

## Testing the API

### Using cURL

```bash
# Get all recipes
curl http://localhost:3001/api/v1/recipes

# Get single recipe
curl http://localhost:3001/api/v1/recipes/pasta-carbonara

# Register user
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","first_name":"John","last_name":"Doe"}'

# Login user
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get authenticated user profile
curl http://localhost:3001/api/v1/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Create a new collection
2. Set the base URL to `http://localhost:3001/api/v1`
3. Add requests for each endpoint
4. For authenticated endpoints, add the token to the Authorization header (Bearer token)

## Support

For issues or questions about the API, please open an issue on GitHub or contact the development team.
