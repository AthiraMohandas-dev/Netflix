import React, { useEffect, useState } from "react";
import "./Banner.css";
import axios from "../../axios";

function Banner() {
  const [movie, setMovie] = useState("");
  useEffect(() => {
    axios
      .get(
        `trending/all/week?api_key=${process.env.REACT_APP_API_KEY}&language=en-US`,
      )
      .then((res) => {
        const randomIndex = Math.floor(Math.random() * res.data.results.length);

        setMovie(res.data.results[randomIndex]);
      });
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${process.env.REACT_APP_imageUrl}/${movie.backdrop_path
          })`,
      }}
      className="banner"
    >
      <div className="content">
        <h1 className="title">{movie.title}</h1>
        <div className="banner_buttons">
          <button className="button">Play</button>
          <button className="button">My List</button>
        </div>
        <h1 className="description">{movie.overview}</h1>
      </div>
      <div className="fade_bottom"></div>
    </div>
  );
}

export default Banner;
