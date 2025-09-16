import { useState, useEffect } from "react";
import "../styles/Navbar.css";   // ✅ go up one level, then into styles


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">THORSwap</div>

        {/* Menu Links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#">Swap</a></li>
          <li><a href="#">Pools</a></li>
          <li><a href="#">Liquidity</a></li>
          <li><a href="#">Stats</a></li>
          <li><a href="#">Docs</a></li>
        </ul>

        {/* Right side items like wallet connect (you can add later) */}
        <div className="navbar-right">
          <button className="wallet-btn">Connect Wallet</button>
        </div>
        

        {/* Hamburger toggle */}
        <div className={`menu-toggle ${isOpen ? "active" : ""}`} onClick={()=> setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
