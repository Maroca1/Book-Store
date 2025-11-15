import React from "react";
import "./Book.css";
import { TbShoppingBag } from "react-icons/tb";
import { Link } from "react-router-dom";
import { useCart } from "../../CartContext";

const Book = ({ book }) => {
  const { addToCart } = useCart();

  const handleAddToCartClick = (e) => {
    e.preventDefault(); // ndalon navigimin kur klikohet vetëm mbi ikonën
    e.stopPropagation();
    console.log("Adding to cart:", book);

    addToCart(book);
  };

  return (
    <Link to={`/books/${book.id}`} className="book-item">
      <div className="book-image-container">
        <img src={book.image} alt={book.title} />
        {book.oldPrice && <span className="book-sale-badge">Sale!</span>}
        <div className="add-crd" onClick={handleAddToCartClick}>
          <TbShoppingBag />
        </div>
      </div>
      <div className="book-details">
        <p className="book-genre">{book.genre}</p>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-price">
          {book.oldPrice && (
            <span className="book-old-price">${book.oldPrice.toFixed(2)}</span>
          )}
          ${book.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default Book;
