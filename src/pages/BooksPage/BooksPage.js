import React from "react";
import Header from "../../components/shared/Header/Header";
import BooksPageBanner from "./BooksPageBanner";
import Banner from "../../components/shared/Banner/Banner";
import Book from "../../components/Books/Book";
import books from "../../components/Books/BooksData";
import "./BooksPage.css";
import FirstToKnow from "../../components/shared/FirstToKnow/FirstToKnow";
import Footer from "../../components/shared/Footer/Footer";

const BooksPage = () => {
  const otherBooks = books.slice(0, 8);
  return (
    <div>
      <Header />
      <div className="bp-banner">
        <BooksPageBanner />
        <Banner />

        <div className="more-books">
          <h2>More Books</h2>
          <div className="books-grid">
            {otherBooks.map((b) => (
              <Book key={b.id} book={b} />
            ))}
          </div>
        </div>
      </div>

      <FirstToKnow />
      <Footer />
    </div>
  );
};

export default BooksPage;
