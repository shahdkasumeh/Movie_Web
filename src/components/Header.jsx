import React from "react";
import Logo from "../img/movie_logo.png";
import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="header">
      <div className="header_container">
        <div className="Logo">
          <img src={Logo} alt="Logo" />
          <p>cineMax</p>
        </div>

        <div className="header_links">
          <Link to="/">Home</Link>
          <Link to="/MyList">My List</Link>
          <Link to="/Trending">Trending</Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
