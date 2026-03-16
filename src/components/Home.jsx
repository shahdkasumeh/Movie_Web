import React from "react";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import { useAuth } from "../context/GlobalApi";
import MovieCard from "./MovieCard";
import MovieBackground from "../img/movie_background.jpg";
import "./Home.css";

const Home = () => {
  const { dispatch, movies, searchTerm, searchMovie } = useAuth();

  // handle search movie function
  const handleFilterMovies = (event) => {
    const searchValue = event.target.value;
    dispatch({
      type: "SET_SEARCH_TERM",
      payload: searchValue,
    });
  };
  console.log("Movies:", movies);
  console.log("SearchMovie:", searchMovie);

  // Loading check
  if (!movies || movies.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "#666" }}>
        Loading movies...
      </div>
    );
  }

  return (
    <div className="home_page">
      <div className="img_background">
        <img src={MovieBackground} alt="movie background" />
      </div>
      <div className="search_bar">
        <Paper
          component="form"
          sx={{
            p: "2px 4px",
            display: "flex",
            alignItems: "center",
            width: 400,
          }}
        >
          <InputBase
            sx={{ ml: 1, flex: 1 }}
            placeholder="Search"
            inputProps={{ "aria-label": "search google maps" }}
            onChange={handleFilterMovies}
          />
          <IconButton type="button" sx={{ p: "10px" }} aria-label="search">
            <SearchIcon />
          </IconButton>
        </Paper>
      </div>
      <div className="set_movie">
        {(searchTerm.trim() ? searchMovie : movies).map((item, index) => (
          <MovieCard
            key={index}
            title={item.Title}
            Year={item.Year}
            time={item.Runtime}
            category={item.Genre}
            poster={item.Poster}
            rating={item.Ratings?.[0]?.Value || "N/A"}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
