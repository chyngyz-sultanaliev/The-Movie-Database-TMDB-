/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API/index";
import Popular from "../Popular";
import { useNavigate } from "react-router-dom";
import Videos from "../videos";
import TopRated from "../TopRated";
import { MovieContext } from "../context";
import { translations } from "../../API/translate/Translate";

const Hero = () => {
  const [randomMovie, setRandomMovie] = useState([]);
  const [randomMovie2, setRandomMovie2] = useState([]);
  const [movieName, setMovieName] = useState("");
  const nav = useNavigate();
  const { language } = useContext(MovieContext);

  async function getBg(key) {
    const randomPage = Math.floor(Math.random() * 10 + 5);
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=${language}&page=${randomPage}`
    );
    let { results } = res.data;
    if (results.length > 0) {
      const randomIndex = Math.floor(Math.random() * results.length);
      const randomIndex2 = Math.floor(Math.random() * results.length);
      setRandomMovie(results[randomIndex]);
      setRandomMovie2(results[randomIndex2]);
    }
  }

  useEffect(() => {
    getBg(api_key);
  }, [language]);

  const handleSearch = () => {
    nav(`/search/${movieName}`);
    setMovieName("");
  };
  const texts = translations[language] || translations["ru-RU"];

  return (
    <>
      <section
        id="hero"
        style={{
          background: `url("https://image.tmdb.org/t/p/w1920_and_h427_multi_faces/${randomMovie.backdrop_path}") no-repeat `,
          height: "100%",
          width: "100%",
          objectFit: "cover",
          Color: "white",
        }}
      >
        <div className="hero">
          <div className="hero--section1">
            <h1>
              {texts.welcome}
              <span>{texts.explore}</span>
            </h1>
            <div className="hero--section1__input">
              <input
                type="text"
                placeholder={texts.searchPlaceholder}
                value={movieName}
                onChange={(e) => setMovieName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button onClick={() => handleSearch()}>
                {texts.searchButton}
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="popular">
        <h1
          style={{
            marginTop: "25px",
            marginLeft: "60px",
          }}
        >
          {texts.popular}
        </h1>
        <Popular />
      </div>
      <div
        className="videos"
        style={{
          background: `url("https://image.tmdb.org/t/p/w1920_and_h427_multi_faces/${randomMovie2.backdrop_path}") no-repeat `,
          height: "100%",
          width: "100%",
          objectFit: "cover",
          Color: "white",
        }}
      >
        {randomMovie.id && <Videos videosId={randomMovie.id} />}
      </div>
      <div className="popular">
        <h1
          style={{
            marginTop: "25px",
            marginLeft: "60px",
          }}
        >
          {texts.trending}
        </h1>
        <TopRated />
      </div>
    </>
  );
};

export default Hero;
