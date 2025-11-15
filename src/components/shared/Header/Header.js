import React, { useState } from "react";
import { useCart } from "../../../CartContext";
import "./Header.css";
import { Link } from "react-router-dom";
import { IoMdSearch } from "react-icons/io";
import { CiShoppingBasket } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import CartItems from "../../Cart/CartItems";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const { totalPrice } = useCart();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const toggleSidebar = () => {
    setOpen(!open);
    console.log("Sidebar toggled:", !open);
  };

  return (
    <div className="header">
      <Link to="/" className="header-logo">
        <h1>JohnRoberts</h1>
      </Link>

      <div className="head-links">
        <Link to="/">Home</Link>
        <Link to="/Books">Books</Link>
        <Link to="/AboutA">About Author</Link>
        <Link to="/Blog">Blog</Link>
        <Link to="/Contact">Contact</Link>
      </div>

      <div className="head-right">
        <div className="head-search">
          <IoMdSearch />
        </div>
        <p>${totalPrice.toFixed(2)}</p>
        <div className="head-cart" onClick={toggleSidebar}>
          <CiShoppingBasket className="shop-icon" />
        </div>
        <div className="menu" onClick={toggleMenu}>
          <GiHamburgerMenu />
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link to="/Books" onClick={() => setIsMenuOpen(false)}>
            Books
          </Link>
          <Link to="/AboutA" onClick={() => setIsMenuOpen(false)}>
            About Author
          </Link>
          <Link to="/Blog" onClick={() => setIsMenuOpen(false)}>
            Blog
          </Link>
          <Link to="/Contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
      {open && (
        <>
          <div className="overlay" onClick={toggleSidebar}></div>
          <CartItems toggleSidebar={toggleSidebar} />
        </>
      )}
    </div>
  );
}

export default Header;
