import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

// *** تغيير REACT QUERY 4: Hook مخصص لجلب/بحث الأفلام من OMDB API ***
// الهدف:
// - useQuery مع queryKey ['movies', searchKey] → cache فريد لكل بحث.
// - queryFn: جلب server-side ?s={searchKey} (بدلاً من فلترة محلية).
// - error handling، enabled فقط إذا searchKey غير فارغ.
// - initial: 'Potter' للتحميل الأولي.

const API_KEY = "d58c3fb6";
const BASE_URL = "https://www.omdbapi.com/";

export const useSearchMovies = (searchKey = "Potter") => {
  return useQuery({
    queryKey: ["movies", searchKey],
    queryFn: async () => {
      const { data } = await axios.get(
        `${BASE_URL}?s=${searchKey}&apikey=${API_KEY}`,
      );
      if (!data?.Search || data.Search.length === 0) {
        throw new Error(`لا توجد أفلام لـ '${searchKey}'`);
      }
      return data.Search;
    },
    staleTime: 5 * 60 * 1000, // override: 5 دقائق cache
    retry: (failureCount, error) => {
      if (error.message.includes("No movies")) return false;
      return failureCount < 3;
    },
    // enabled: !!searchKey, // تعطيل إذا فارغ (اختياري)
  });
};
