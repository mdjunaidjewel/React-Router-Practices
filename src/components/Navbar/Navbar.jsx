import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
      <div className=" bg-red-900 ">
        <ul className="w-11/12 mx-auto flex justify-center items-center gap-5 py-5 font-semibold text-white">
          <li className="hover:text-black duration-200">
            <NavLink to="/">Home</NavLink>
          </li>
          <li className="hover:text-black duration-200">
            <NavLink to="/about">About</NavLink>
          </li>
          <li className="hover:text-black duration-200">
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li className="hover:text-black duration-200">
            <NavLink to="/users">Users</NavLink>
          </li>
          <li className="hover:text-black duration-200">
            <NavLink to="/users2">Users2</NavLink>
          </li>
        </ul>
      </div>
    );
};

export default Navbar;