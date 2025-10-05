/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import { MovieContext } from "../context";

const Videos = ({ videosId }) => {
  const [videos, setVideos] = useState([]);
  const [count, setCount] = useState(7);
  const { language } = useContext(MovieContext);

  async function getVideos(key) {
    let res = await axios(
      ` https://api.themoviedb.org/3/movie/${videosId}/videos?api_key=${key}&language=${language}
  `
    );
    let { results } = res.data;
    setVideos(results);
  }

  useEffect(() => {
    if (videosId) {
      getVideos(api_key);
    }
  }, [videosId, language]);
  if (!videos || videos.length === 0) {
    return null;
  }
  return (
    <div id="videos">
      <div className="container">
        <h1>Трейлеры</h1>
        <div className="videos">
          {videos.slice(0, count).map((el) => (
            <div key={el.id} className="videos--card">
              <iframe
                width="914"
                height="514"
                src={`https://www.youtube.com/embed/${el.key}`}
                title="БОГАТЫЙ vs БЕДНЫЙ СТУДЕНТ !"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          ))}
          {count <= videos.length ? (
            <button onClick={() => setCount(count + videos.length)}>Еще</button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Videos;
