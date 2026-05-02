import React from "react";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchMovies } from "../context/SearchApi";
import { useAuth } from "../context/GlobalApi";
import { useState, useEffect } from "react";
// *** تغيير REACT QUERY 5: إضافة useSearchMovies + useState/useEffect لـ debounce بحث server-side ***
import MovieCard from "./MovieCard";
import MovieBackground from "../img/movie_background.jpg";
import "./Home.css";

const Home = () => {
  const { dispatch } = useAuth(); // *** تغيير REACT QUERY 5: احتفاظ بـ dispatch لـ watchlist فقط، إزالة movies/search ***

  const [searchKey, setSearchKey] = useState(""); // *** تغيير REACT QUERY 5: searchKey لـ useQuery key ***
  const [debouncedKey, setDebouncedKey] = useState("");

  // debounce بسيط للبحث (300ms تأخير)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKey(searchKey);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchKey]);

  const handleFilterMovies = (event) => {
    const searchValue = event.target.value;
    setSearchKey(searchValue);
  };
  console.log("Debounced SearchKey:", debouncedKey);

  const {
    data: movies,
    isLoading,
    error,
  } = useSearchMovies(debouncedKey || "Potter");
  // *** تغيير REACT QUERY 5: useSearchMovies بدلاً من context movies/searchMovie ***

  if (isLoading) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "#666" }}>
        جاري تحميل الأفلام...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "red" }}>
        خطأ في جلب الأفلام: {error.message}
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
        {movies.map(
          (
            item,
            index, // *** تغيير REACT QUERY 5: دائماً movies من query (server-side search) - لا حاجة لفلترة محلية ***
          ) => (
            <MovieCard
              key={index}
              title={item.Title}
              Year={item.Year}
              poster={item.Poster}
            />
          ),
        )}
      </div>
    </div>
  );
};

export default Home;
