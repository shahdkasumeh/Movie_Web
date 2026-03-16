import React from "react";

const MovieCard = ({ poster }) => {
  return (
    <div className="movie_card">
      <img src={poster} />
    </div>
  );
};

export default MovieCard;
