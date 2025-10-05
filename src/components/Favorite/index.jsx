import React from "react";
import { MovieContext } from "../context";
import { useContext } from "react";
import { Link } from "react-router-dom";
import Img from "../../assets/images/cardLogo.jpg";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { FaList } from "react-icons/fa6";
import { BsFillBookmarkFill, BsFillBookmarkXFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";

const Favorite = () => {
  const { favorite, setFavorite } = useContext(MovieContext);

  function delFavorite(id) {
    let res = JSON.parse(localStorage.getItem("favorite")) || [];
    let result = res.filter((el) => el.id !== id);
    setFavorite(result);
    localStorage.setItem("favorite", JSON.stringify(result));
  }

  return (
    <div id="favorite">
      <div className="container">
        <div className="favorite-cards">
          {favorite?.map((el) => (
            <div className="favorite" key={el.id}>
              <div className="favorite--card">
                <img
                  src={
                    el.poster_path
                      ? `https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`
                      : Img
                  }
                  alt="img"
                />
              </div>
              <div className="favorite--title">
                <div className="favorite--title__name">
                  <div className="favorite--title__name--rate">
                    <CircularProgressbar
                      value={Math.round(el.vote_average * 10)}
                      text={`${Math.round(el.vote_average * 10)}%`}
                      styles={{
                        root: {},
                        path: {
                          stroke: `rgba(29, 253, 74,  ${
                            Math.round(el.vote_average * 10) / 100
                          })`,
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
                  <h3>Rate</h3>
                </div>
                <h1>
                  {el.title}
                  <span style={{ marginLeft: "10px" }}>
                    (
                    {el.release_date
                      ? el.release_date.slice(0, 4)
                      : "Год не указан"}
                    )
                  </span>
                </h1>
                <div className="favorite--title__name">
                  <div className="favorite--title__name--icon">
                    <FaList />
                  </div>
                  <div className="favorite--title__name--icon">
                    <FaHeart />
                  </div>
                  <div
                    style={{ color: "yellow" }}
                    className="favorite--title__name--icon"
                  >
                    <BsFillBookmarkFill s onClick={() => delFavorite(el.id)} />
                  </div>
                </div>
                <div className="favorite--title__name">
                  <span>{el.release_date}</span>
                  <span>{el.genres?.map((el) => el.name).join(", ")}</span>
                  <span>{Math.floor(el.runtime / 60)} ч</span>
                  <span>{el.runtime % 60} мин</span>
                </div>

                <p className="tagline">"{el.tagline}"</p>

                <p className="overview">{el.overview}</p>
              </div>
              <hr />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
