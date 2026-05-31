#!/bin/bash

set -e

echo "Initializing database..."

DATABASE_URL=${DATABASE_URL:-"postgresql://recipe_user:recipe_pass@localhost:5432/recipe_db"}

# Create database tables from schema
echo "Creating database schema..."
psql "$DATABASE_URL" -f ./backend/schema.sql

echo "Database initialized successfully!"
echo "You can now seed sample data using: psql $DATABASE_URL -f ./backend/scripts/seed-recipes.sql"
