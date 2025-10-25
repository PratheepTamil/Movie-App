import React from 'react';
import { useContext } from 'react'; 
import { WatchListContext } from '../context/WatchListContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const {watchList}=useContext(WatchListContext);
    return (
      <nav className='bg-gray-900 text-white p-4 flex justify-between fixed w-full z-20 '>
        <Link className='text-2xl font-bold' to="/">Movie App</Link>
        <Link className='text-lg' to="/WatchList">WatchList({watchList.length})</Link>
        
      </nav>
    );
};

export default Navbar;