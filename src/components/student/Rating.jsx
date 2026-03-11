import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';

const Rating = ({ initialRating, onRate, readonly = false }) => {
  const [rating, setRating] = useState(initialRating || 0);

  // Update internal state if initialRating changes (e.g., from an API)
  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const handleRating = (value) => {
    if (!readonly) {
      setRating(value);
      if (onRate) onRate(value); // Pass the value back to the parent component
    }
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <img
          key={star}
          src={assets.star}
          alt="star"
          onClick={() => handleRating(star)}
          className={`w-5 h-5 transition-all duration-200 ${
            !readonly ? 'cursor-pointer hover:scale-110' : ''
          } ${
            star <= rating ? 'opacity-100' : 'opacity-20 grayscale'
          }`}
        />
      ))}
    </div>
  );
};

export default Rating;