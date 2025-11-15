import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaYoutube, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">JohnRoberts</div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/about">About Author</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-icons">
          <a href="#">
            <FaInstagram />
          </a>
          <a href="#">
            <FaFacebookF />
          </a>
          <a href="#">
            <FaYoutube />
          </a>
          <a href="#">
            <FaTwitter />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        Copyright © 2025 Book Store | Powered by Book Store
      </div>
    </footer>
  );
};

export default Footer;
