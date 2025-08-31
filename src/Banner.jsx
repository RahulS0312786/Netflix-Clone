import React, { useEffect, useState } from 'react';
import instance from './axios';
import requests from './requests';

function truncate(str, n) {
  return str?.length > n ? str.substr(0, n - 1) + "..." : str;
}

const Banner = () => {
  const [movie, setMovie] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await instance.get(requests.fetchNetflixOriginals);
        const randomIndex = Math.floor(Math.random() * request.data.results.length);
        const selectedMovie = request.data.results[randomIndex] || {};
        setMovie(selectedMovie);
        console.log('Banner Backdrop:', selectedMovie.backdrop_path); // Debug backdrop
      } catch (error) {
        console.error('Oops, something went wrong:', error);
      }
    }
    fetchData();
  }, []);

  console.log('Banner Movie:', movie);
  return (
    <header className="banner" style={{
      backgroundSize: "cover",
      backgroundImage: movie.backdrop_path 
        ? `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`
        : "none", // Fallback if no backdrop
      backgroundPosition: "center center",
      height: "450px",
      position: "relative",
    }}>
      <div className="banner__contents">
        <h1 className="banner__title">{movie?.title || movie?.name || movie?.original_name || 'No Title'}</h1>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
        <p className="banner__description">{truncate(movie?.overview, 150)}</p>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
};

export default Banner;