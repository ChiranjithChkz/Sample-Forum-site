import React from 'react';
import cuetLogo from '../assets/cuet-logo.png';
import ifLogo from '../assets/if-cuet.png'

const Navbar = () => {
  return (
    <div className="navbar shadow-sm bg-gradient-to-br from-green-500 via-cyan-400 to-blue-600 px-2">

      <div className="navbar-start ">
        <img
          className="h-12 sm:h-16 md:h-24 rounded-full"
        
           src=''
        />
      </div>

         <div className="text-center text-white leading-tight">
          <h1 className="font-bold md:text-xl sm:text-base md:text-lg">
            Anynomous Forum
          </h1>
          <p className="text-xs sm:text-sm md:text-base">
            Chittagong University of Engineering and Technology
          </p>
        </div> 

      <div className="navbar-end">
        <img
          className="h-12 sm:h-16 md:h-24 rounded-full"
          src={cuetLogo}
          alt="CUET Logo"
        />
      </div>
    </div>
  );
};


export default Navbar;