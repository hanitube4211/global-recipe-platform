'use client';

import { useState } from 'react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export default function RatingStars({
  rating,
  count,
  interactive = false,
  onRate,
}: RatingStarsProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const displayRating = hoveredRating || rating;

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && onRate?.(star)}
            onMouseEnter={() => interactive && setHoveredRating(star)}
            onMouseLeave={() => interactive && setHoveredRating(0)}
            className={`text-2xl transition ${
              star <= displayRating ? 'text-yellow-400' : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
          >
            ★
          </button>
        ))}
      </div>
      <div className="text-sm">
        <span className="font-bold">{rating.toFixed(1)}</span>
        {count !== undefined && <span className="text-gray-600">({count})</span>}
      </div>
    </div>
  );
}
