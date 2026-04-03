import React from 'react';
import type { Episode } from '../../types';
import './EpisodeItem.scss';

interface EpisodeItemProps {
  episode: Episode;
}

const EpisodeItem: React.FC<EpisodeItemProps> = ({ episode }) => {
  return (
    <article className="episode-item">
      <div className="episode-item__video"> 
        <div className="episode-item__number" aria-label={`Episode ${episode.number}`}>
            {episode.number}
        </div>
        
        <div className="episode-item__thumbnail">
            <img 
            className="episode-item__image" 
            src={episode.thumbnail} 
            alt={`${episode.title} thumbnail`}
            loading="lazy"
            onError={(e) => {
                e.currentTarget.style.display = 'none';
            }}
            />
            <button 
            className="episode-item__play"
            aria-label={`Play ${episode.title}`}
            type="button"
            >
            <svg className="episode-item__play-icon" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="50" height="50" rx="25" fill="black" fill-opacity="0.6"/>
                <path d="M36.25 25C36.25 31.2132 31.2132 36.25 25 36.25C18.7868 36.25 13.75 31.2132 13.75 25C13.75 18.7868 18.7868 13.75 25 13.75C31.2132 13.75 36.25 18.7868 36.25 25Z" stroke="#E4E4E7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M29.8874 24.5902C30.2089 24.7688 30.2089 25.2312 29.8874 25.4098L22.8839 29.3006C22.5715 29.4742 22.1875 29.2483 22.1875 28.8909V21.1091C22.1875 20.7517 22.5715 20.5258 22.8839 20.6994L29.8874 24.5902Z" stroke="#E4E4E7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            </button>
        </div>
      </div>
     

      <div className="episode-item__content">
        <header className="episode-item__header">
          <h3 className="episode-item__title">{episode.title}</h3>
          <div className="episode-item__duration" aria-label={`Duration: ${episode.duration}`}>
            <svg 
              className="episode-item__clock-icon" 
              viewBox="0 0 24 24" 
              fill="currentColor"
              role="img"
              aria-hidden="true"
            >
              <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" />
            </svg>
            <span>{episode.duration}</span>
          </div>
        </header>
        <p className="episode-item__description">{episode.description}</p>
      </div>
    </article>
  );
};

export default EpisodeItem;
