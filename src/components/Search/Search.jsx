/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import { useParams } from "react-router-dom";
import MovioCard from "../MovieCard";
import { MovieContext } from "../context";

const Search = () => {
  const [search, setSearch] = useState([]);
  const { kinoName } = useParams();
  const { language } = useContext(MovieContext);

  async function getSearch(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=${language}&query=${kinoName}`
    );
    let { results } = res.data;
    setSearch(results);
  }

  useEffect(() => {
    getSearch(api_key);
  }, [kinoName, language]);

  return (
    <div id="popular">
      <div className="container">
        <div className="popular">
          {search.length === 0 ? (
            <p>Ничего не найдено</p>
          ) : (
            search.map((el) => <MovioCard el={el} key={el.id} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
