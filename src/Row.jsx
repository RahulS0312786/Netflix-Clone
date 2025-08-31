import React, { useEffect, useState, useRef } from 'react';
import instance from './axios';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';
import MovieDetails from './MovieDetails';

const base_url = "https://image.tmdb.org/t/p/w500/";

const Row = ({ title, fetchUrl, isLargeRow }) => {
  const [movies, setMovies] = useState([]);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState(null);

  const clickTimeout = useRef(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await instance.get(fetchUrl);
        setMovies(request.data.results);
      } catch (error) {
        console.error('Oops, something went wrong:', error);
      }
    }
    fetchData();
  }, [fetchUrl]);

  const openMovieDetails = (movieId) => {
    setSelectedMovieId(movieId);
  };

  const closeMovieDetails = () => {
    setSelectedMovieId(null);
  };

  const playTrailer = (movie) => {
    if (trailerUrl) {
      setTrailerUrl(null);
    } else {
      movieTrailer(movie?.name || movie?.title || "")
        .then((url) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get('v'));
        })
        .catch((error) => {
          console.log('Error fetching trailer:', error);
          setTrailerUrl(null);
        });
    }
  };

  const handleClick = (movie) => {
    if (clickTimeout.current) {
      clearTimeout(clickTimeout.current);
      clickTimeout.current = null;
      // Double click: play trailer
      playTrailer(movie);
    } else {
      clickTimeout.current = setTimeout(() => {
        openMovieDetails(movie.id);
        clickTimeout.current = null;
      }, 250);
    }
  };

  const opts = {
    height: '390',
    width: '100%',
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row__posters">
        {movies.map((movie) => {
          const imagePath = isLargeRow ? movie.poster_path : movie.backdrop_path;
          if (!imagePath) return null;

          return (
            <img
              key={movie.id}
              className={`row__poster ${isLargeRow && "row__posterLarge"}`}
              src={`${base_url}${imagePath}`}
              alt={movie.name || movie.title || 'Movie poster'}
              style={{ height: '100px', width: 'auto', cursor: 'pointer', marginRight: '10px' }}
              onClick={() => handleClick(movie)}
            />
          );
        })}
      </div>

      {trailerUrl && (
        <div style={{ position: 'relative', marginTop: '20px', maxWidth: '640px' }}>
          <button
            onClick={() => setTrailerUrl(null)}
            style={{
              position: 'absolute',
              right: '10px',
              top: '10px',
              zIndex: 10,
              backgroundColor: 'rgba(0,0,0,0.7)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              cursor: 'pointer',
              fontSize: '20px',
              lineHeight: '28px',
              textAlign: 'center',
              padding: 0,
            }}
            aria-label="Close trailer"
          >
            &times;
          </button>
          <YouTube videoId={trailerUrl} opts={opts} />
        </div>
      )}

      {selectedMovieId && (
        <MovieDetails movieId={selectedMovieId} onClose={closeMovieDetails} />
      )}
    </div>
  );
};

export default Row;
