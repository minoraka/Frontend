import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <div className="headerWrapper">
        <div className="headerLogo">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR82C52y5HRJAXyq6OdNfwM_pzrgkFjBbFKGnjDxmmTHJRxB9elTXErd98&s=10"
            alt=""
          />
        </div>

        {/* маркированый список */}
        <ul className="headerList">
          <li>
            <Link to="/">Home</Link>
          </li>  
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/aboutUs">About US</Link>
          </li>
          <li>
            <Link to="/create">Create course</Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
