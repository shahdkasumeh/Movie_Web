import React from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const initialState = {
  movies: [],
  searchMovie: [],
  searchTerm: "", // مصطلح البحث
  movieList: [],
};

const AppReducer = (state = initialState, action) => {
  switch (action.type) {
    //لعرض نتائج ال api كاملة
    case "SET_DATA":
      return {
        ...state,
        movies: action.payload,
        searchMovie: action.payload,
      };
    //لعرض نتائج البحث
    case "SET_SEARCH_TERM": {
      const searchTerm = action.payload;
      const filtered = state.movies.filter((item) => {
        return (
          item.Title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.Plot || "").toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      return {
        ...state,
        searchTerm: searchTerm,
        searchMovie: filtered,
      };
    }
    case "ADD_TO_LIST":
      return {
        ...state,
        movieList: [...state.movieList, action.payload],
      };
    default:
      return state;
  }
};

export default AppReducer;
