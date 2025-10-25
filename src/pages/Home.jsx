import React, { useEffect, useState } from "react";
import MovieCard from "../component/MovieCard";
const Home = () => {
  const [movies,setMovies] = useState([])
  const [page,setPage] = useState(1);
  const [Search,setSearch] = useState("");

  useEffect(() => {
    let url =`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=9d31a70596e993a23001f3ef0a00cd50`;
    if(Search){
      url = `https://api.themoviedb.org/3/search/movie?query=${Search}&api_key=9d31a70596e993a23001f3ef0a00cd50`;
        }

    fetch(url)
    .then((res) => res.json())
    .then((data) => setMovies(data.results))
  }, [page,Search]);
  return (
    <div className="p-4 pt-20 ">
      <input
        className="z-20 p-2 w-3/4 md:w-1/2 border rounded-md border-gray-500 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white fixed top-20 left-1/2 transform -translate-x-1/2"
        type="text"
        placeholder="Search Movies..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="movie-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-14 ">
        {movies.map((movie, index) => {
          return <MovieCard key={index} movie={movie} />;
        })}
      </div>
      <div className="pagination-container flex justify-between mt-5">
        <button disabled={page == 1} onClick={() => {
          setPage(prev => prev - 1);
        }} className="p-2 border rounded-md bg-[#111827] text-white ">PREVIOUS</button>
        <button onClick={() => {
          setPage(prev => prev + 1);
        }} className="p-2 border rounded-md bg-[#111827] text-white"> NEXT</button>
      </div>
    </div>
  );
};

export default Home;


