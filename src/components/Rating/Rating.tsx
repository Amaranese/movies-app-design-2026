import React from 'react';
import type { Rating as RatingType } from '../../types';
import './Rating.scss';

interface RatingProps {
  rating: RatingType;
}

const Rating: React.FC<RatingProps> = ({ rating }) => {
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating.value);
    const hasHalfStar = rating.value % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
          <svg key={i} width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 0.5L12.1158 5.2114L17.5595 6.71885L14.0416 11.1381L14.2901 16.7812L9 14.801L3.70993 16.7812L3.95845 11.1381L0.440492 6.71885L5.88415 5.2114L9 0.5Z" fill="#E60000"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
          <svg key="half" width="18" height="17" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.75021 18.5L9.81818 16.3108V0.5L6.24415 5.7088L0 7.37539L4.03527 12.2612L3.75021 18.5Z" fill="#E60000"/>
            <path d="M13.0946 5.7088L9.81836 0.5V16.3108L15.3807 18.5L15.1194 12.2612L18.8184 7.37539L13.0946 5.7088Z" fill="#999999"/>
         </svg>
      );
    }

    const emptyStars = rating.maxValue - Math.ceil(rating.value);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
          <svg key={`empty-${i}`} width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 0.5L12.1158 5.2114L17.5595 6.71885L14.0416 11.1381L14.2901 16.7812L9 14.801L3.70993 16.7812L3.95845 11.1381L0.440492 6.71885L5.88415 5.2114L9 0.5Z" fill="#999999"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className="rating">
      <div className="rating__source">{rating.source}</div>
      <div className="rating__content">
        <div className="rating__stars">{renderStars()}</div>
        <div className="rating__value">{rating.value}</div>
    </div>
    </div>
  );
};

export default Rating;
