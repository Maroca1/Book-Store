import React from "react";
import { FaPlayCircle } from "react-icons/fa";
import "./AudiobookBanner.css";

const audiobooks = [
  {
    title: "Teebo: A Fallen Empire",
    image: "/images/albumcover1.webp",
  },
  {
    title: "Future and Beyond",
    image: "/images/albumcover2.webp",
  },
  {
    title: "The Darkside of IT",
    image: "/images/albumcover3.webp",
  },
  {
    title: "Data Has a Better Idea",
    image: "/images/albumcover5.webp",
  },
];

const AudiobookBanner = () => {
  return (
    <div className="audiobook-banner">
      <div className="audiobook-header">
        <h2>Latest Audiobook</h2>
        <p>
          Vulputate vulputate eget cursus nam ultricies mauris, malesuada
          elementum lacus arcu, sit dolor ipsum, ac felis, egestas vel tortor
          eget aenean.
        </p>
      </div>

      <div className="audiobook-grid">
        {audiobooks.map((book, index) => (
          <div className="audiobook-card" key={index}>
            <div className="audiobook-thumb">
              <img src={book.image} alt={book.title} />
            </div>
            <h3>{book.title}</h3>
            <a href="#" className="listen-now">
              <FaPlayCircle /> Listen Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AudiobookBanner;
