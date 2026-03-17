import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { createContext, useContext, useReducer } from "react";
import AppReducer from "./AppReducer";
import { initialState } from "./AppReducer";

const GlobalContext = createContext();

const GlobalApi = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?s=Potter&apikey=d58c3fb6`)
      .then((response) => {
        if (response.data && response.data.Search) {
          dispatch({
            type: "SET_DATA",
            payload: response.data.Search,
          });
        }
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        movies: state.movies,
        searchTerm: state.searchTerm,
        searchMovie: state.searchMovie,
        movieList: state.movieList,
        dispatch: dispatch,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalApi;

export const useAuth = () => {
  return useContext(GlobalContext);
};
