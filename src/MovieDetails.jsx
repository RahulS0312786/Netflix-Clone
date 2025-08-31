import React, { useEffect, useState } from 'react';
import instance from './axios';

const MovieDetails = ({ movieId, onClose }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      if (!movieId) return;
      try {
        const response = await instance.get(`/movie/${movieId}?api_key=6cb8c032b55a63d0e2fe0df3fb43f1b5&language=en-US`);
        setDetails(response.data);
      } catch (error) {
        console.error("Failed to fetch movie details", error);
      }
    }
    fetchDetails();
  }, [movieId]);

  // Close modal on background click
  const handleBackgroundClick = e => {
    if (e.target.className === 'movie-details-overlay') {
      onClose();
    }
  };

  if (!details) return null;

  return (
    <div className="movie-details-overlay" onClick={handleBackgroundClick} style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div className="movie-details-content" style={{
        background: '#111',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '700px',
        color: 'white',
        overflowY: 'auto',
        maxHeight: '80vh',
      }}>
        <button onClick={onClose} style={{
          background: 'red',
          border: 'none',
          color: 'white',
          padding: '5px 10px',
          cursor: 'pointer',
          marginBottom: '10px',
          borderRadius: '4px',
          float: 'right',
        }}>
          Close
        </button>
        <h2>{details.title || details.name}</h2>
        <p><strong>Release Date:</strong> {details.release_date}</p>
        <p><strong>Rating:</strong> {details.vote_average} / 10</p>
        <img 
          src={`https://image.tmdb.org/t/p/w500/${details.poster_path}`} 
          alt={details.title} 
          style={{ width: '200px', float: 'left', marginRight: '20px' }}
        />
        <p>{details.overview}</p>
        <div style={{ clear: 'both' }}></div>
      </div>
    </div>
  );
};

export default MovieDetails;
