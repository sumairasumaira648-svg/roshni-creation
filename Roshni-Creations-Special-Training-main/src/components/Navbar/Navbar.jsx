import { useState } from "react";
import "./Navbar.css";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

import logo from "../../assets/RCLogo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Shop", "Collections", "New Arrivals", "Custom Orders"];

  return (
    <header className="navbar">
      <div className="nav-container">
        {/* left side links */}
        <nav className="nav-links">
          {links.map((link, i) => (
            <a key={i} href="/" className="Collections">
              {link}
            </a>
          ))}
        </nav>

        {/* middle logo */}
        <a href="/" className="logo">
          <img src={logo} alt="logo" />
        </a>

        {/* right icons */}
        <div className="nav-icons">
          <FiSearch />
          <FiHeart />

          <FiShoppingBag />

          <FiUser />
          {/* mobile button */}
          <button onClick={() => setOpen(!open)} className="menu-btn">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
