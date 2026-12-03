import React, { useEffect, useState } from "react";
import "./RowPost.css";
import axios from "../../axios";
import YouTube from "react-youtube";

function RowPost(props) {
  const [state, setState] = useState([]);
  const [movie, setMovie] = useState([]);
  let url;
  switch (props.title) {
    case "Netflix Originals":
      url = `discover/tv?api_key=${process.env.REACT_APP_API_KEY}&with_networks=213`;
      break;
    case "Action":
      url = `/discover/movie?api_key=${process.env.REACT_APP_API_KEY}&with_genres=28`;
      break;
    case "Comedy":
      url = `/discover/movie?api_key=${process.env.REACT_APP_API_KEY}&with_genres=35'`;
      break;
    case "Horror":
      url = `/discover/movie?api_key=${process.env.REACT_APP_API_KEY}&with_genres=27`;
      break;
    case "Romance":
      url = `/discover/movie?api_key=${process.env.REACT_APP_API_KEY}&with_genres=10749`;
      break;
    default:
      url = `discover/tv?api_key=${process.env.REACT_APP_API_KEY}&with_networks=213`;
      break;
  }
  useEffect(() => {
    axios.get(url).then((res) => {
      setState(res.data.results);
    });
  }, [url]);
  const playVideo = (id) => {
    axios
      .get(
        `/movie/${id}/videos?api_key=${process.env.REACT_APP_API_KEY}&language=en-US`,
      )
      .then((res) => {
        if (res.data.results.length !== 0) setMovie(res.data.results[0]);
        else console.log("Empty Array");
      });
  };
  const opts = {
    height: "390",
    width: "640",
    playerVars: {
      autoplay: 1,
    },
  };
  return (
    <div className="row">
      <h1>{props.title}</h1>
      <div className="posters">
        {state.map((movie, index) => (
          <img
            key={index}
            onClick={() => playVideo(movie.id)}
            className="poster"
            alt="poster"
            src={
              props.isSmall
                ? `${process.env.REACT_APP_imageUrl}/${movie.poster_path}`
                : `${process.env.REACT_APP_imageUrl}/${movie.backdrop_path}`
            }
          />
        ))}
      </div>
      {movie && <YouTube videoId={movie.key} opts={opts} />}
    </div>
  );
}

export default RowPost;
