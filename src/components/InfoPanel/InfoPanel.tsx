import React from 'react';
import type { SeriesInfo } from '../../types';
import Rating from '../Rating/Rating';
import './InfoPanel.scss';

interface InfoPanelProps {
  seriesInfo: SeriesInfo;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ seriesInfo }) => {
  return (
    <aside className="info-panel" aria-labelledby="info-panel-title">
      <h2 id="info-panel-title" className="visually-hidden">Series Information</h2>
      
      <section className="info-panel__section" aria-labelledby="release-year-label">
        <div className="info-panel__label" id="release-year-label">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.625 2.5V4.375M14.375 2.5V4.375M2.5 15.625V6.25C2.5 5.21447 3.33947 4.375 4.375 4.375H15.625C16.6605 4.375 17.5 5.21447 17.5 6.25V15.625M2.5 15.625C2.5 16.6605 3.33947 17.5 4.375 17.5H15.625C16.6605 17.5 17.5 16.6605 17.5 15.625M2.5 15.625V9.375C2.5 8.33947 3.33947 7.5 4.375 7.5H15.625C16.6605 7.5 17.5 8.33947 17.5 9.375V15.625" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>
          Released Year
        </span>
        </div>
        <div className="info-panel__value" aria-labelledby="release-year-label">{seriesInfo.releaseYear}</div>
      </section>

      <section className="info-panel__section" aria-labelledby="languages-label">
        <div className="info-panel__label" id="languages-label">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.75 17.5L13.125 8.125L17.5 17.5M10 15H16.25M2.5 4.68447C4.13797 4.48022 5.8067 4.375 7.5 4.375M7.5 4.375C8.43401 4.375 9.36054 4.40701 10.2786 4.47M7.5 4.375V2.5M10.2786 4.47C9.31361 8.88151 6.40723 12.5668 2.5 14.5852M10.2786 4.47C11.0249 4.5212 11.7655 4.59288 12.5 4.68447M8.67606 11.7635C7.32129 10.3849 6.23087 8.74575 5.48694 6.92805" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>
          Available Languages
        </span>
        </div>
        <div className="info-panel__languages" role="list" aria-labelledby="languages-label">
          {seriesInfo.languages.map((language) => (
            <span key={language} className="info-panel__language" role="listitem">
              {language}
            </span>
          ))}
        </div>
      </section>

      <section className="info-panel__section" aria-labelledby="ratings-label">
        <div className="info-panel__label" id="ratings-label">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.56663 2.91557C9.72675 2.53059 10.2721 2.53059 10.4322 2.91557L12.2039 7.17511C12.2714 7.33741 12.424 7.4483 12.5992 7.46235L17.1978 7.83101C17.6134 7.86433 17.7819 8.38301 17.4653 8.65426L13.9617 11.6555C13.8282 11.7698 13.7699 11.9492 13.8106 12.1202L14.8811 16.6076C14.9778 17.0132 14.5366 17.3338 14.1808 17.1164L10.2438 14.7117C10.0938 14.6201 9.9051 14.6201 9.7551 14.7117L5.8181 17.1164C5.46228 17.3338 5.02106 17.0132 5.11781 16.6076L6.18822 12.1202C6.229 11.9492 6.1707 11.7698 6.03721 11.6555L2.53361 8.65426C2.21695 8.38301 2.38548 7.86433 2.80109 7.83101L7.39963 7.46235C7.57485 7.4483 7.72748 7.33741 7.79498 7.17511L9.56663 2.91557Z" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>
          Ratings
        </span>
        </div>
        <div className="info-panel__ratings" role="list" aria-labelledby="ratings-label">
          {seriesInfo.ratings.map((rating, index) => (
            <div key={`${rating.source}-${index}`} role="listitem">
              <Rating rating={rating} />
            </div>
          ))}
        </div>
      </section>

      <section className="info-panel__section" aria-labelledby="genres-label">
        <div className="info-panel__label" id="genres-label">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.125 5C3.125 3.96447 3.96447 3.125 5 3.125H6.875C7.91053 3.125 8.75 3.96447 8.75 5V6.875C8.75 7.91053 7.91053 8.75 6.875 8.75H5C3.96447 8.75 3.125 7.91053 3.125 6.875V5Z" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M3.125 13.125C3.125 12.0895 3.96447 11.25 5 11.25H6.875C7.91053 11.25 8.75 12.0895 8.75 13.125V15C8.75 16.0355 7.91053 16.875 6.875 16.875H5C3.96447 16.875 3.125 16.0355 3.125 15V13.125Z" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M11.25 5C11.25 3.96447 12.0895 3.125 13.125 3.125H15C16.0355 3.125 16.875 3.96447 16.875 5V6.875C16.875 7.91053 16.0355 8.75 15 8.75H13.125C12.0895 8.75 11.25 7.91053 11.25 6.875V5Z" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M11.25 13.125C11.25 12.0895 12.0895 11.25 13.125 11.25H15C16.0355 11.25 16.875 12.0895 16.875 13.125V15C16.875 16.0355 16.0355 16.875 15 16.875H13.125C12.0895 16.875 11.25 16.0355 11.25 15V13.125Z" stroke="#999999" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>
          Genres
        </span>
        </div>
        <div className="info-panel__genres" role="list" aria-labelledby="genres-label">
          {seriesInfo.genres.map((genre) => (
            <span key={genre} className="info-panel__genre" role="listitem">
              {genre}
            </span>
          ))}
        </div>
      </section>

      <section className="info-panel__section" aria-labelledby="director-label">
        <div className="info-panel__label" id="director-label"><span>Director</span></div>
        <div className="info-panel__person">
          <div className="info-panel__avatar">
            <img 
              src={seriesInfo.director.avatar} 
              alt={`${seriesInfo.director.name} avatar`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div className="info-panel__person-info">
            <div className="info-panel__person-name">{seriesInfo.director.name}</div>
            <div className="info-panel__person-from">From {seriesInfo.director.from}</div>
          </div>
        </div>
      </section>

      <section className="info-panel__section" aria-labelledby="music-label">
        <div className="info-panel__label" id="music-label"><span>Music</span></div>
        <div className="info-panel__person">
          <div className="info-panel__avatar">
            <img 
              src={seriesInfo.music.avatar} 
              alt={`${seriesInfo.music.name} avatar`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div className="info-panel__person-info">
            <div className="info-panel__person-name">{seriesInfo.music.name}</div>
            <div className="info-panel__person-from">From {seriesInfo.music.from}</div>
          </div>
        </div>
      </section>
    </aside>
  );
};

export default InfoPanel;
