import React, { useState } from "react";
import "./BooksClick.css";
import Book from "./Book";
import books from "./BooksData";
import FirstToKnow from "../shared/FirstToKnow/FirstToKnow";

const BooksClick = (props) => {
  const { book, quantity, setQuantity } = props;

  if (!book) {
    return <div className="not-found">Libri nuk u gjet!</div>;
  }

  const otherBooks = books.slice(4, 8);

  return (
    <>
      <div className="book-details-wrapper">
        <div className="book-cover">
          <img src={book.image} alt={book.title} />
        </div>
        <div className="book-info-section">
          <div className="breadcrumb">
            Home / {book.category} / {book.title}
          </div>
          <p className="genre-label">{book.genre}</p>
          <h1 className="book-title">{book.title}</h1>
          <div className="price-section">
            <span className="price">${book.price.toFixed(2)}</span>
            <span className="shipping-note"> + {book.shipping}</span>
          </div>
          <p className="book-description">{book.description}</p>
          <div className="purchase-section">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="quantity-input"
            />
            <button className="add-to-cart-btn">Add to cart</button>
          </div>
          <div className="book-meta">
            <p>
              <strong>Category:</strong> {book.category}
            </p>
            <p>
              <strong>Tags:</strong> {book.tags.join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="other-books-section">
        <h2>Related Products</h2>
        <div className="books-grid">
          {otherBooks.map((b) => (
            <Book key={b.id} book={b} />
          ))}
        </div>
      </div>
      <FirstToKnow />
    </>
  );
};

export default BooksClick;
