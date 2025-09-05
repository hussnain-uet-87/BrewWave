import React, { useState } from "react";
import { RiSearch2Line, RiCloseLine, RiMenu3Line } from "react-icons/ri";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed text-[#FAF3E0] bg-[#2C1B12] top-0 left-0 w-full z-50">
      <div className="max-w-7xl px-[5vw] sm:px-[10vw] py-4 mx-auto flex   items-center justify-between">
        {/* desktop screenview */}
        <a href="#" className="text-xl font-semibold tracking-wider">BrewWave</a>
        <div className="hidden sm:flex text-lg gap-4 items-center content-center">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#benefits">Benefits</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
        <RiSearch2Line className="hidden sm:block text-xl cursor-pointer" />
        {/* mobile hamburger */}
        <div className="sm:hidden">
          <button className="text-2xl" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
        {/* mobile menu */}
        {isOpen && (
          <div className="absolute sm:hidden top-15 left-0 w-full text-[#FAF3E0] bg-[#2C1B12] flex flex-col items-center gap-6 py-6 shadow-md z-50">
            <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#benefits">Benefits</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
