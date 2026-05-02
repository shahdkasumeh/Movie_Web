import React from "react";
// *** تغيير REACT QUERY 2: إزالة imports لـ axios/useEffect (الجلب الآن في useQuery) ***
import { createContext, useContext, useReducer } from "react";
import AppReducer from "./AppReducer";
import { initialState } from "./AppReducer";

const GlobalContext = createContext();

const GlobalApi = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // *** تغيير REACT QUERY 2: حذف useEffect الجلب اليدوي - الآن useQuery في SearchApi.jsx يدير الجلب مع caching/error ***

  return (
    <GlobalContext.Provider
      value={{
        // *** تغيير REACT QUERY 2: إزالة movies/searchTerm/searchMovie - الآن من useQuery، الاحتفاظ بـ watchlist فقط ***
        movieList: state.movieList,
        dispatch: dispatch,
      }} // الهدف: فصل data الديناميكي عن local watchlist
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalApi;

export const useAuth = () => {
  return useContext(GlobalContext);
};
