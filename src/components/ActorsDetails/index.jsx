/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import { useParams } from "react-router-dom";
import User from "../../assets/images/user.webp";
import { TiArrowRightThick } from "react-icons/ti";
import { TiArrowLeftThick } from "react-icons/ti";
import Img from "../../assets/images/cardLogo.jpg";
import { Link } from "react-router-dom";
import { MovieContext } from "../context";
const ActorsDetails = () => {
  const [actorsDetails, setActorsDetails] = useState([]);
  const [ovieCredits, setMovieCredits] = useState([]);
  const [count, setCount] = useState(300);
  const [countOvie, setCountOvie] = useState(7);
  const { language } = useContext(MovieContext);

  const { actorId } = useParams();

  async function getActorsDetails(key) {
    const [actorRes, creditsRes] = await Promise.all([
      axios(
        `          https://api.themoviedb.org/3/person/${actorId}?api_key=${key}&language=${language}
`
      ),
      axios(
        `          https://api.themoviedb.org/3/person/${actorId}/movie_credits?api_key=${key}&language=${language}
`
      ),
    ]);

    setActorsDetails(actorRes.data);
    setMovieCredits(creditsRes.data.cast);
  }

  useEffect(() => {
    getActorsDetails(api_key);
  }, [actorId , language]);

  const {
    name,
    profile_path,
    place_of_birth,
    birthday,
    popularity,
    biography,
    also_known_as,
  } = actorsDetails;

  return (
    <div id="actorsDetails">
      <div className="container">
        <div className="actorsDetails">
          <div className="actorsDetails--img">
            {profile_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${profile_path}`}
                alt={name}
              />
            ) : (
              User
            )}
            <div className="actorsDetails--img__text">
              <h3>Персональная информация</h3>
              <p>
                <strong>Дата рождения</strong> <span>{birthday}</span>
              </p>
              <p>
                <strong>Место рождения</strong> <span>{place_of_birth}</span>
              </p>
              <p>
                <strong>Tакже известный как</strong>{" "}
                <span>{also_known_as?.join(", ")}</span>
              </p>
              <p>
                <strong>Популярность</strong> <span>{popularity}</span>
              </p>
            </div>
          </div>
          <div className="actorsDetails--text">
            <h1>{name}</h1>
            <p>
              <strong>Биография</strong>
              {biography?.length >= count ?(
                <>
                  <p>{biography.slice(0, count)}</p>
                  {count < biography.length ? (
                    <span onClick={() => setCount(biography.length)}>
                      Читать еще <TiArrowRightThick />
                    </span>
                  ) : (
                    <span onClick={() => setCount(300)}>
                      <TiArrowLeftThick /> Скрыть
                    </span>
                  )}
                </>
              ) : (
                <p>Нет информации</p>
              )}
            </p>
            <h2>Фильмография</h2>
            <div className="actorsDetails--text__cards">
              {ovieCredits.slice(0, countOvie).map((movie) => (
                <div
                  key={movie.id}
                  className="actorsDetails--text__cards--card"
                >
                  <Link to={`/movieCard/${movie.id}`}>
                    <img
                      src={
                        movie.poster_path
                          ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${movie.poster_path}`
                          : Img
                      }
                      alt="img"
                    />
                  </Link>
                  <div className="actorsDetails--text__cards--card__text">
                    {movie.title.length < 12 ? (
                      <h2>{movie.title}</h2>
                    ) : (
                      <h2>{movie.title.slice(0, 12)}...</h2>
                    )}
                    {movie.title.length < 12 ? (
                      <h4>{movie.character}</h4>
                    ) : (
                      <h4>{movie.character.slice(0, 12)}...</h4>
                    )}
                  </div>
                </div>
              ))}
              {countOvie <= ovieCredits.length ? (
                <button
                  onClick={() => setCountOvie(countOvie + ovieCredits.length)}
                >
                  Еще
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActorsDetails;
