import React, { use } from "react"; 
import { useContext } from "react";
import { WatchListContext } from "../context/WatchListContext";
import WatchList from "../pages/WatchList";

const MovieCard = ({ movie }) => {
  const {toggleWatchList, watchList}=useContext(WatchListContext);
  const inWatchList =watchList.some(m => m.id === movie.id);

  return (
    <div className="bg-gray-900 p-4 rounded-lg shadow-md text-white relative">
      <img
        className="w-full h-80 object-contain rounded-md"
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        alt={movie.title}
      />
      <h3 className="text-lg font-bold mt-4">{movie.title}</h3>
      <p className="text-sm text-gray-400">{movie.relese_date}</p>
      <button className="absolute top-2 right-2 text-red-500 text-2xl" onClick={() => toggleWatchList(movie)}>
        {inWatchList? <ion-icon name="heart"></ion-icon> : <ion-icon name="heart-outline"></ion-icon> }
      </button>
    </div>
  );
};
export default MovieCard;