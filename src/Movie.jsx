import React from "react";
import "./Movie.css";

const Movie = ({ title, hall, price, poster, onLike, onDislike }) => {
  const defaultPrice = 300;
  const displayPrice = price !== undefined ? price : defaultPrice;
  
  return(
    <div className="container">
      <div className="img">
        <img className="movie-img" src={poster} alt={title} />
      </div>
      <div className="info">
        <div>
          <span>{title}</span>
          {hall !== undefined ? (
            <span>, sala: {hall}, cena: {displayPrice}din</span>
          ) : (
            <span> Film još uvek nije u ponudi</span>
          )}
        </div>
        <div className="buttons">
          <button onClick={() => onLike(title)}>Like</button>
          <button onClick={() => onDislike(title)}>Dislike</button>
        </div>
      </div>
    </div>
  );
};

export default Movie;