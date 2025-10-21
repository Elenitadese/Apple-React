import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaYoutube } from "react-icons/fa"; // ✅ YouTube icon from react-icons
import logo from "../../assets/images/icons/logo-sm.png";
import searchIcon from "../../assets/images/icons/search-icon-sm.png";
import cartIcon from "../../assets/images/icons/cart-sm.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  // 🔍 Keeps search icon static (no route)
  const handleSearchClick = () => {
    // alert("Search clicked! (No navigation, stays on page)");
  };

  return (
    <div className="nav-wrapper fixed-top">
      <div className="container">
        <nav className="navbar navbar-expand-md">
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleNavbar}
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon">☰</span>
          </button>

          <Link className="navbar-brand mx-auto" to="/">
            <img src={logo} alt="Apple Logo" />
          </Link>

          <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
            <ul className="navbar-nav nav-justified w-100 nav-fill">
              <li className="nav-item">
                <Link className="nav-link" to="/mac">
                  Mac
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/iphone">
                  iPhone
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/ipad">
                  iPad
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/watch">
                  Watch
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/tv">
                  TV
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/music">
                  Music
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/support">
                  Support
                </Link>
              </li>

              {/* 🔍 Search Icon (no route) */}
              <li className="nav-item">
                <button
                  className="nav-link bg-transparent border-0"
                  onClick={handleSearchClick}
                >
                  <img src={searchIcon} alt="Search" />
                </button>
              </li>

              {/* ▶️ YouTube Icon from React Icons */}
              <li className="nav-item">
                <Link className="nav-link" to="/youtube">
                  <FaYoutube size={20} color="red" />
                </Link>
              </li>

              {/* 🛒 Cart */}
              <li className="nav-item">
                <Link className="nav-link" to="/cart">
                  <img src={cartIcon} alt="Cart" />
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Header;

