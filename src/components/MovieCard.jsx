import React from "react";
import "./MovieCard.css";
import { useAuth } from "../context/GlobalApi";

const MovieCard = ({ title, Year, poster }) => {
  const { dispatch } = useAuth();

  const handleAddToList = () => {
    dispatch({
      type: "ADD_TO_LIST",
      payload: {
        title: title,
        year: Year,
        poster: poster,
      },
    });
  };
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
      <button className="movie-watch-btn" onClick={handleAddToList}>
        ADD TO LIST
      </button>
    </div>
  );
};

export default MovieCard;
