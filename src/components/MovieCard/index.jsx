import { Link } from "react-router-dom";
import { getProgressColor } from "../../Colors";
import React from "react";
import Img from "../../assets/images/cardLogo.jpg";

const MovioCard = ({ el }) => {
  return (
    <div key={el.id} className="popular--card">
      <Link to={`/movieCard/${el.id}`}>
        <img
          src={
            el.poster_path
              ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`
              : Img
          }
          alt="img"
        />
      </Link>
      <div className="popular--card__text">
        <h2>{el.title}</h2>
        <h4>{el.release_date}</h4>
      </div>
      <div
        className="popular--card__rate"
        style={{
          "--progress": Math.round(el.vote_average * 10),
          ...getProgressColor(Math.round(el.vote_average * 10)),
        }}
      >
        <h1>
          {Math.round(el.vote_average * 10)} <span>%</span>
        </h1>
      </div>
    </div>
  );
};

export default MovioCard;
