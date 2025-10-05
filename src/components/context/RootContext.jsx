import React, { useEffect, useState } from "react";
import { MovieContext } from ".";

const RootContext = ({ children }) => {
  const [favorite, setFavorite] = useState([]);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("dark");
    return saved ? JSON.parse(saved) : false;
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("language");
    return saved || "en-US";
  });

  // Сохраняем изменения в localStorage
  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);
  function getFavorite() {
    let res = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(res);
  }
  useEffect(() => {
    getFavorite();
  }, []);
  return (
    <MovieContext.Provider
      value={{ dark, setDark, favorite, setFavorite, language, setLanguage }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default RootContext;
