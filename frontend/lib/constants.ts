export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export const DEFAULT_PAGE_SIZE = 20;

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

export const RATING_OPTIONS = [1, 2, 3, 4, 5];

export const TIME_UNITS = [
  { value: 'minutes', label: 'minutes' },
  { value: 'hours', label: 'hours' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'views', label: 'Most Popular' },
  { value: 'prep_time', label: 'Quickest' },
];
