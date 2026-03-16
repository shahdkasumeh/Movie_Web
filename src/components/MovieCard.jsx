import React from "react";
import "./MovieCard.css"; // تأكد من استيراد ملف CSS

const MovieCard = ({ title, Year, poster }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={poster} alt={title} />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{Year}</span>
        </div>
      </div>
      <button className="movie-watch-btn">ADD TO LIST</button>
    </div>
  );
};

export default MovieCard;
