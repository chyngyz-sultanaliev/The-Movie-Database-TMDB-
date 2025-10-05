/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import axios from "axios";
import Logo from "../../assets/images/logo.svg";
import { api_key } from "../../API";
import Img from "../../assets/images/cardLogo.jpg";
import { CgDarkMode } from "react-icons/cg";
import { MovieContext } from "../context";
import { translations } from "../../API/translate/Translate";
import { BiMoon, BiSun } from "react-icons/bi";

const Header = () => {
  const [movieName, setMovieName] = useState("");
  const [searchMovie, setSearchMovie] = useState([]);
  const nav = useNavigate();
  const { dark, setDark, setLanguage, language } = useContext(MovieContext);
  const getSearchMovies = async (name) => {
    let res = await axios.get(
      `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&language=${language}&query=${name}`
    );
    let { results } = res.data;
    setSearchMovie(results);
  };

  useEffect(() => {
    getSearchMovies(movieName);
  }, [movieName, language]);
  const labels = translations[language] || translations["ru-RU"];

  const handleSearch = () => {
    if (movieName.trim()) {
      nav(`/search/${movieName}`);
      setMovieName("");
    }
  };
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header--nav">
            <img src={Logo} width={200} alt="Logo" />
            <NavLink to="/">{labels.home}</NavLink>
            <NavLink to="/popular">{labels.popular}</NavLink>
            <NavLink to="/toprated">{labels.trending}</NavLink>
            <NavLink to="/favorite">{labels.favorite}</NavLink>
          </div>

          <div className="header--search">
            <a
              href="#"
              onClick={() => setDark(!dark)}
              style={{ fontSize: "30px", color: "#fff" }}
            >
           {dark ?  
              <BiMoon />:
              <BiSun/>
           }   
            </a>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              name="language"
              id="language"
            >
              <option value="ru-RU">Русский</option>
              <option value="ky-KG">Кыргызча</option>
              <option value="en-US">English</option>
              <option value="ja-JP">日本語</option>
              <option value="fr-FR">Français</option>
              <option value="de-DE">Deutsch</option>
              <option value="es-ES">Español</option>
              <option value="it-IT">Italiano</option>
              <option value="ko-KR">한국어</option>
              <option value="zh-CN">中文 (简体)</option>
              <option value="pt-BR">Português (Brasil)</option>
              <option value="hi-IN">हिन्दी</option>
              <option value="ar-SA">العربية</option>
              <option value="tr-TR">Türkçe</option>
            </select>
            <div className="header--search__form">
              <input
                type="text"
                placeholder={labels.searchPlaceholder}
                value={movieName}
                onChange={(e) => setMovieName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <a onClick={() => handleSearch()}>
                <IoSearch />
              </a>
              {searchMovie.length > 0 && (
                <ul className="header--search__form--card">
                  {searchMovie.map((movie) => (
                    <li
                      key={movie.id}
                      onClick={() => {
                        nav(`/movieCard/${movie.id}`);
                        setMovieName("");
                        setSearchMovie([]);
                      }}
                    >
                      <img
                        src={
                          movie.poster_path
                            ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${movie.poster_path}`
                            : Img
                        }
                        alt="img"
                      />
                      <span>{movie.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
