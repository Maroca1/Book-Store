import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/shared/Header/Header";
import Footer from "../../components/shared/Footer/Footer";
import BooksClick from "../../components/Books/BooksClick";
import books from "../../components/Books/BooksData";

const BookDetails = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <Header />
      <BooksClick book={book} quantity={quantity} setQuantity={setQuantity} />
      <Footer />
    </div>
  );
};

export default BookDetails;
