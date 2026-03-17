import React from "react";
import { useAuth } from "../context/GlobalApi";
import MovieBackground from "../img/movie_background.jpg";
import "./MyWatchedList.css";

const MyWatchList = () => {
  const { movieList, dispatch } = useAuth();

  const handleAddToList = (movie) => {
    const isMovieInList = movieList.some((item) => item.title === movie.title);

    if (!isMovieInList) {
      dispatch({
        type: "ADD_TO_LIST",
        payload: movie,
      });
    }
  };

  return (
    <div className="watchlist-page">
      {/* خلفية الصورة */}
      <div className="watchlist-background">
        <img src={MovieBackground} alt="movie background" />
      </div>

      {/* رأس الصفحة */}
      <div className="watchlist-header">
        <h1 className="watchlist-title">Your List:</h1>
      </div>

      {/* شبكة الأفلام */}
      <div className="watchlist-grid">
        {movieList.length === 0 ? (
          <div className="watchlist-empty">
            <p>Your watch list is empty. Start adding movies!</p>
          </div>
        ) : (
          movieList.map((item, index) => (
            <div key={index} className="watchlist-card">
              <div className="watchlist-poster">
                <img
                  src={
                    item.poster && item.poster !== "N/A"
                      ? item.poster
                      : "https://via.placeholder.com/300x450?text=No+Poster"
                  }
                  alt={item.title}
                />
              </div>
              <div className="watchlist-info">
                <div className="watchlist-movie-title">{item.title}</div>
                {item.year && (
                  <div className="watchlist-movie-year">{item.year}</div>
                )}
              </div>
              <button
                className="watchlist-add-btn"
                onClick={() => handleAddToList(item)}
              >
                Play Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyWatchList;
