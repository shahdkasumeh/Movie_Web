import React from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const initialState = {
  movieList: [],
};

const AppReducer = (state = initialState, action) => {
  switch (action.type) {
    // *** تغيير REACT QUERY 3: حذف SET_DATA/SET_SEARCH_TERM - الجلب/البحث الآن في useQuery (server-side + caching) ***
    // الهدف: reducer بسيط لـ watchlist فقط
    case "ADD_TO_LIST":
      return {
        ...state,
        movieList: [...state.movieList, action.payload],
      };
    default:
      return state;
  }
  // *** تغيير REACT QUERY 3: الـ reducer الآن مخصص لـ watchlist (local mutations مستقبلاً يمكن useMutation) ***
};

export default AppReducer;
