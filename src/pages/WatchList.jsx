import React from 'react';
import Filter from '../component/Filter';
import { useContext } from 'react';
import { useState } from 'react';
import MovieCard from '../component/MovieCard';
import { WatchListContext } from '../context/WatchListContext';

const WatchList = () => {
  const {watchList} = useContext(WatchListContext);
   const [search, setSearch] = useState("");
   const filteredMovies = watchList.filter((movie) =>
     movie.title.toLowerCase().includes(search.toLowerCase())
   );
    return (
        <>
     <div className="p-4 pt-20 ">
      <input
        className="z-20 p-2 w-3/4 md:w-1/2 border rounded-md border-gray-500 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white fixed top-20 left-1/2 transform -translate-x-1/2"
        type="text"
        placeholder="Search Movies..."
        onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className='text-center mt-20 '>
        <Filter/>
      </div>
           <div className="movie-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-14 ">
        {filteredMovies.map((movie, index) => {
          return <MovieCard key={index} movie={movie} />;
        })}
      </div>
        </>
    );
};

export default WatchList;