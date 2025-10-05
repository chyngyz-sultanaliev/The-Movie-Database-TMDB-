/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import User from "../../assets/images/user.webp";
import { Link } from "react-router-dom";
import { MovieContext } from "../context";
const Actors = ({ actorsId }) => {
  const [movieDetails, setMovieDetails] = useState([]);
  const [count, setCount] = useState(9);
  const { language } = useContext(MovieContext);

  async function getMovieDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${actorsId}/credits?api_key=${key}&language=${language}`
    );
    let { cast } = res.data;
    setMovieDetails(cast);
  }
  useEffect(() => {
    getMovieDetails(api_key);
  }, [actorsId, language]);

  return (
    <div id="actors">
      <div className="container">
        <h1>В главных ролях</h1>
        <div className="actors">
          {movieDetails?.slice(0, count).map((el) => (
            <div key={el.id} className="actors--card">
              <Link to={`/movieCard/${actorsId}/${el.id}`}>
                <img
                  src={
                    el.profile_path
                      ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${el.profile_path}`
                      : User
                  }
                  alt="img"
                />
              </Link>
              <div className="actors--card__text">
                <h2>{el.name}</h2>
                <h4>{el.character}</h4>
              </div>
            </div>
          ))}
          {count <= movieDetails.length ? (
            <button onClick={() => setCount(count + movieDetails.length)}>
              Еще
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Actors;
