import React from "react";
import books from "./BooksData";
import Book from "./Book";
import "./Books.css";
import { useNavigate } from "react-router-dom";

const Books = () => {
  const bestSellingBooks = books.slice(0, 4);
  const navigate = useNavigate();

  return (
    <section className="books-section">
      <div className="books-header">
        <h2>Best Selling Books</h2>
        <p>
          Vulputate vulputate eget cursus nam ultricies mauris, malesuada
          elementum lacus arcu, sit dolor ipsum, ac felis, egestas vel tortor
          eget aenean.
        </p>
      </div>

      <div className="books-grid">
        {bestSellingBooks.map((book) => (
          <Book key={book.id} book={book} />
        ))}
      </div>

      <div className="books-footer">
        <button
          className="books-shop-button"
          onClick={() => navigate("/Books")}
        >
          Shop All Books
        </button>
      </div>
    </section>
  );
};

export default Books;
