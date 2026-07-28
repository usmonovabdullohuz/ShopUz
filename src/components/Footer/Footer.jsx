import React from "react";
import './Footer.scss'
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <h2 className="footer__logo">Shop<span>.</span>uz</h2>
          <p>Eng yaxshi mahsulotlar eng qulay narxlarda.</p>
        </div>

        <div className="footer__links">
          <h4>Sahifalar</h4>
          <Link to="/">Home</Link>
          <Link to="/category">Category</Link>
          <Link to="/rating">Rating</Link>
        </div>

        <div className="footer__contact">
          <h4>Aloqa</h4>
          
          <a  href="https://t.me/usmonovabdullohuz"
            target="_blank"
            rel="noopener noreferrer"
          >
            @usmonovabdullohuz
          </a>
          <a href="tel:+998778771470">
            +998 77 877 14 70
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p> &copy; {new Date().getFullYear()} Shop.uz — Barcha huquqlar himoyalangan</p>
      </div>
    </footer>
  );
};

export default Footer;