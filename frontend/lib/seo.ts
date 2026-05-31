import { Metadata } from 'next';
import { Recipe, BlogPost } from './types';

export function generateMetadata(
  title: string,
  description: string,
  image?: string,
  url?: string
): Metadata {
  return {
    title,
    description,
    keywords: ['recipes', 'cooking', 'food'],
    openGraph: {
      title,
      description,
      images: image ? [{ url: image, width: 1200, height: 630 }] : [],
      url,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
    alternates: {
      canonical: url,
    },
  };
}

// Schema.org Recipe Markup
export function recipeSchema(recipe: Recipe & { ingredients?: any[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: recipe.image_url,
    prepTime: `PT${recipe.prep_time_minutes}M`,
    cookTime: `PT${recipe.cook_time_minutes}M`,
    totalTime: `PT${(recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0)}M`,
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: 'Dinner',
    difficultyLevel: recipe.difficulty_level,
    recipeIngredient: recipe.ingredients?.map((ing: any) => `${ing.quantity} ${ing.unit} ${ing.ingredient_name}`) || [],
    recipeInstructions: {
      '@type': 'HowToStep',
      text: recipe.instructions,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: recipe.rating_avg,
      ratingCount: recipe.rating_count,
    },
  };
}

// Schema.org Blog Post Markup
export function blogPostSchema(post: BlogPost & { author?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.featured_image_url,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    articleBody: post.content,
  };
}

// Schema.org Organization
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Global Recipe Platform',
    url: 'https://globalrecipeplatform.com',
    logo: 'https://globalrecipeplatform.com/logo.png',
    sameAs: [
      'https://www.facebook.com/globalrecipeplatform',
      'https://www.twitter.com/globalrecipeplatform',
      'https://www.instagram.com/globalrecipeplatform',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@globalrecipeplatform.com',
    },
  };
}

// Breadcrumb Schema
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
