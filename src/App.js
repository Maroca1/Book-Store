import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import BookDetails from "./pages/BookDetails/BookDetails";
import BooksPage from "./pages/BooksPage/BooksPage";
import Contact from "./pages/Contact/Contact";
import { CartProvider } from "./CartContext";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/Books" element={<BooksPage />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
