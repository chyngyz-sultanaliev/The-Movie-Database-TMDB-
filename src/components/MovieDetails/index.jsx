/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API/index";
import Img from "../../assets/images/cardLogo.jpg";
import Actors from "../Actors";
import Videos from "../videos";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { FaList, FaUnlockKeyhole } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineClose } from "react-icons/md";
import { BsFillBookmarkFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { MovieContext } from "../context";
import { useParams } from "react-router-dom";

const MovioDetails = () => {
  const [movieDetails, setMovieDetails] = useState({});
  const [backdrop, setBackdrop] = useState(true);
  const [yellow, setYellow] = useState(false);
  const { movieId } = useParams();
  const { favorite, setFavorite, language } = useContext(MovieContext);
  const value = Math.round(movieDetails.vote_average * 10);

  async function getMovieDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${key}&language=${language}`
    );
    let { data } = res;
    setMovieDetails(data);
  }
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(stored);

    const exists = stored.some((item) => item.id === movieDetails.id);
    setYellow(exists);
  }, [movieDetails]);

  // Добавление / удаление из избранного
  function addToFavorite(el) {
    const stored = JSON.parse(localStorage.getItem("favorite")) || [];

    const exists = stored.some((item) => item.id === el.id);
    let updatedFavorites;

    if (exists) {
      // ❌ Удаляем, если уже есть
      updatedFavorites = stored.filter((item) => item.id !== el.id);
      setYellow(false);
    } else {
      // ✅ Добавляем, если нет
      updatedFavorites = [...stored, el];
      setYellow(true);
    }

    // Обновляем состояние и localStorage
    setFavorite(updatedFavorites);
    localStorage.setItem("favorite", JSON.stringify(updatedFavorites));
  }
  useEffect(() => {
    getMovieDetails(api_key);
    if (!backdrop) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [backdrop, favorite, language]);

  return (
    <>
      <div
        id="movieDetails"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://image.tmdb.org/t/p/w1920_and_h427_multi_faces/${movieDetails.backdrop_path}")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "100%",
          width: "100%",
        }}
      >
        <div className="container">
          <div className="movieDetails">
            <div className="movieDetails--card">
              <img
                onClick={() => setBackdrop(!backdrop)}
                src={
                  movieDetails.poster_path
                    ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${movieDetails.poster_path}`
                    : Img
                }
                alt="img"
              />
            </div>
            <div className="movieDetails--title">
              <h1>
                {movieDetails.title}
                <span style={{ marginLeft: "10px" }}>
                  (
                  {movieDetails.release_date
                    ? movieDetails.release_date.slice(0, 4)
                    : "Год не указан"}
                  )
                </span>
              </h1>
              <div className="movieDetails--title__name">
                <span>{movieDetails.release_date}</span>
                <span>
                  {movieDetails.genres?.map((el) => el.name).join(", ")}
                </span>
                <span>{Math.floor(movieDetails.runtime / 60)} ч</span>
                <span>{movieDetails.runtime % 60} мин</span>
              </div>

              <div className="movieDetails--title__name">
                <div className="movieDetails--title__name--rate">
                  <CircularProgressbar
                    value={value}
                    text={`${value}%`}
                    styles={{
                      root: {},
                      path: {
                        stroke: `rgba(29, 253, 74,  ${value / 100})`,
                      },
                      text: {
                        fill: "white",
                        fontSize: "30px",
                      },
                      background: {
                        fill: "rgba(249, 6, 6, 0.1)",
                      },
                    }}
                  />
                </div>
                <h3>Рейтинг</h3>
              </div>
              <div className="movieDetails--title__name">
                <div className="movieDetails--title__name--icon">
                  <FaList />
                </div>
                <div className="movieDetails--title__name--icon">
                  <FaHeart />
                </div>
                <div
                  className="movieDetails--title__name--icon"
                  style={{
                    color: yellow ? "yellow" : "#fff",
                    cursor: "pointer",
                  }}
                >
                  <BsFillBookmarkFill
                    onClick={() => addToFavorite(movieDetails)}
                  />
                </div>
              </div>

              <p className="tagline">"{movieDetails.tagline}"</p>

              <p className="overview">{movieDetails.overview}</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className="movieDetails--backdrop"
        style={{ display: backdrop ? "none" : "block" }}
      >
        <div className="movieDetails--backdrop__cards">
          <div className="movieDetails--backdrop__cards--card">
            <img
              src={
                movieDetails.poster_path
                  ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${movieDetails.poster_path}`
                  : Img
              }
              alt="img"
            />
            <div className="movieDetails--backdrop__cards--card__title">
              <h3>
                info <FaUnlockKeyhole />
              </h3>
              <hr />
              <form>
                <h4>
                  <span>Добавлено</span>UserName
                </h4>
                <h4>
                  <span>Размер</span>
                  <a
                    href={`https://media.themoviedb.org/t/p/original/${movieDetails.poster_path} `}
                    target="blank"
                  >
                    1000x1500
                  </a>
                </h4>
                <h4>
                  <label htmlFor="">Язык</label>
                  <select>
                    <option value="">En</option>
                  </select>
                </h4>
                <h4>
                  <span>
                    Люди с тегом <FaPlus />
                  </span>
                  <hr />
                  <span>Записей не добавлено.</span>
                </h4>
              </form>
              <div className="movieDetails--backdrop__cards--card__title--rightLeft">
                <FaArrowLeftLong size={20} />
                <FaArrowRightLong size={20} />
              </div>
            </div>
            <div
              onClick={() => setBackdrop(!backdrop)}
              className="movieDetails--backdrop__cards--card__close"
            >
              <MdOutlineClose />
            </div>
          </div>
        </div>
      </div>
      <Actors actorsId={movieId} />
      <Videos videosId={movieId} />
    </>
  );
};

export default MovioDetails;
