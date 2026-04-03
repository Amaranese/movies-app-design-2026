import React, { useState, useEffect } from 'react';
import type { Season } from '../../types';
import EpisodeItem from '../EpisodeItem/EpisodeItem';
import './Seasons.scss';

interface SeasonsProps {
  seasons: Season[];
}

const Seasons: React.FC<SeasonsProps> = ({ seasons: initialSeasons }) => {
  const [seasons, setSeasons] = useState(initialSeasons);
  const [animatingSeasons, setAnimatingSeasons] = useState<Set<string>>(new Set());
  const [collapsingSeason, setCollapsingSeason] = useState<string | null>(null);

  const toggleSeason = (seasonId: string) => {
    const season = seasons.find(s => s.id === seasonId);
    
    if (season?.isExpanded) {
      // Если сезон открыт, начинаем анимацию закрытия
      setCollapsingSeason(seasonId);
      
      // Через время анимации закрываем сезон
      setTimeout(() => {
        setSeasons(prev => 
          prev.map(season => 
            season.id === seasonId 
              ? { ...season, isExpanded: false }
              : season
          )
        );
        setCollapsingSeason(null);
      }, 250); // Время анимации закрытия
    } else {
      // Если сезон закрыт, открываем с анимацией
      setAnimatingSeasons(prev => new Set(prev).add(seasonId));
      
      setSeasons(prev => 
        prev.map(season => 
          season.id === seasonId 
            ? { ...season, isExpanded: true }
            : season
        )
      );
    }
  };

  // Обработка клавиатуры
  const handleKeyDown = (event: React.KeyboardEvent, seasonId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleSeason(seasonId);
    }
  };


  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatingSeasons(new Set());
    }, 400);

    return () => clearTimeout(timer);
  }, [animatingSeasons]);



  return (
    <section className="seasons" aria-labelledby="seasons-title">
      <h2 id="seasons-title" className="seasons__title">Seasons and Episodes</h2>
      
      <div className="seasons__list" role="region" aria-live="polite">
        {seasons.map((season) => (
          <div key={season.id} className="seasons__item">
            <button 
              className={`seasons__header ${season.isExpanded ? 'seasons__header--expanded' : ''}`}
              onClick={() => toggleSeason(season.id)}
              onKeyDown={(e) => handleKeyDown(e, season.id)}
              aria-expanded={season.isExpanded}
              aria-controls={`season-content-${season.id}`}
              id={`season-button-${season.id}`}
              tabIndex={0}
            >
              <div className="seasons__info">
                <span className="seasons__name">
                  {season.title}
                </span>
                <span className="seasons__count">
                  {season.episodeCount} Episodes
                </span>
              </div>
              
              <div className="seasons__toggle" aria-hidden="true">
                <svg 
                  className={`seasons__arrow ${season.isExpanded ? 'seasons__arrow--expanded' : ''}`} 
                  width="44" 
                  height="44" 
                  viewBox="0 0 44 44" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={season.isExpanded ? "Collapse season" : "Expand season"}
                >
                  <rect x="0.5" y="0.5" width="43" height="43" rx="21.5" fill="#141414"/>
                  <rect x="0.5" y="0.5" width="43" height="43" rx="21.5" stroke="#262626"/>
                  <path d="M22 15.75V28.25M22 28.25L27.625 22.625M22 28.25L16.375 22.625" stroke="#999999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>

            {(season.isExpanded || collapsingSeason === season.id) && season.episodes.length > 0 && (
              <div 
                className={`seasons__episodes ${
                  animatingSeasons.has(season.id) ? 'seasons__episodes--animating' : ''
                } ${
                  collapsingSeason === season.id ? 'seasons__episodes--collapsing' : ''
                }`}
                id={`season-content-${season.id}`}
                role="region"
                aria-labelledby={`season-button-${season.id}`}
                aria-hidden={!season.isExpanded}
                key={`episodes-${season.id}`}
              >
                {season.episodes.map((episode, index) => (
                  <div
                    key={episode.id}
                    style={{
                      animationDelay: collapsingSeason === season.id ? '0s' : `${index * 0.05}s`
                    }}
                    className={`seasons__episode-wrapper ${
                      collapsingSeason === season.id ? 'seasons__episode-wrapper--collapsing' : ''
                    }`}
                  >
                    <EpisodeItem episode={episode} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Seasons;
