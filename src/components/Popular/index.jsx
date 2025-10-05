/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API/index";
import MovioCard from "../MovieCard";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { MovieContext } from "../context";
const Popular = () => {
  const [popular, setPopular] = useState([]);
  const [countPage, setCountPage] = useState(1);
  const [slice, setslice] = useState(4);
  const NextPage = () => setCountPage(countPage + 1);
  const PrevPage = () => countPage > 1 && setCountPage(countPage - 1);
  const { language } = useContext(MovieContext);
  async function getPopular(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=${language}&page=${countPage}`
    );
    let { results } = res.data;
    setPopular(results);
  }
  useEffect(() => {
    getPopular(api_key);
  }, [countPage, language]);

  return (
    <div id="popular">
      <div className="container">
        <div className="popular">
          {popular.slice(0, slice).map((el) => (
            <MovioCard el={el} key={el.id} />
          ))}
        </div>
        <center
          style={{
            marginTop: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() =>
              popular.length > slice
                ? setslice(slice + popular.length)
                : setslice(4)
            }
            style={{
              background: "#1e90ff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              width: "80px",
              height: "45px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              margin: "0 8px",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
              transition: "background 0.3s ease",
            }}
          >
            {popular.length > slice ? "Далее" : "Скрыть"}
          </button>
        </center>
        <center
          style={{
            marginTop: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={PrevPage}
            disabled={countPage === 1}
            style={{
              background: countPage === 1 ? "#e0e0e0" : "#1e90ff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              width: "45px",
              height: "45px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: countPage === 1 ? "not-allowed" : "pointer",
              margin: "0 8px",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background =
                countPage === 1 ? "#e0e0e0" : "#187bcd")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background =
                countPage === 1 ? "#e0e0e0" : "#1e90ff")
            }
          >
            <FaArrowLeftLong size={20} />
          </button>

          {[...Array(10)].map((_, index) => (
            <button
              key={index + 1}
              onClick={() => setCountPage(index + 1)}
              style={{
                background: countPage === index + 1 ? "#1e90ff" : "#ffffff",
                color: countPage === index + 1 ? "#fff" : "#333",
                border: "1px solid #1e90ff",
                borderRadius: "8px",
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                margin: "0 8px",
                fontWeight: "bold",
                boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background =
                  countPage === index + 1 ? "#187bcd" : "#f0f8ff")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background =
                  countPage === index + 1 ? "#1e90ff" : "#ffffff")
              }
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={NextPage}
            style={{
              background: "#1e90ff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              width: "45px",
              height: "45px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              margin: "0 8px",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#187bcd")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#1e90ff")}
          >
            <FaArrowRightLong size={20} />
          </button>
        </center>
      </div>
    </div>
  );
};

export default Popular;
