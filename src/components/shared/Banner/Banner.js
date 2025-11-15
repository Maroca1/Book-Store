import React from "react";
import "./Banner.css";
import BookCover from "../../../assets/BookCover/BookCover.webp";

const Banner = () => {
  return (
    <div>
      <div className="banner flex-b">
        <div className="banner-left flex-c ">
          <h4>New Release</h4>
          <h1>The Sons of the Empire</h1>
          <p>
            Justo habitant at augue ac sed proin consectetur ac urna nisl elit
            nulla facilisis viverra dolor sagittis nisi risus egestas adipiscing
            nibh euismod.
          </p>
          <div className="btn flex">
            <button className="banner-btn">Buy Now</button>
            <button className="banner-btn2">Read Sample</button>
          </div>
        </div>
        <div className="banner-right flex-c">
          <img src={BookCover} alt="Book Cover" className="book-cover" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
