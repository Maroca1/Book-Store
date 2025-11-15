import React from "react";
import Profile from "../../../assets/BookCover/Profile.webp";
import "./Biography.css";
const Biography = () => {
  return (
    <div className="biography">
      <div className="biography-left">
        <img src={Profile} alt="Author" className="author-image" />
      </div>
      <div className="biography-right flex">
        <h4> Biography</h4>
        <h1>John Roberts</h1>
        <p>
          Tellus tellus mattis pulvinar nulla euismod fermentum rhoncus sed
          vestibulum neque praesent pharetra ut fames viverra suscipit gravida
          dictumst volutpat ullamcorper lacus, malesuada enim proin volutpat
          mattis nunc amet, eget vitae egestas. Vulputate vulputate eget cursus
          nam ultricies mauris, malesuada elementum lacus arcu, sit dolor ipsum,
          ac felis, egestas vel tortor eget aenean nam.
        </p>
        <button className="biography-btn">Read More</button>
      </div>
    </div>
  );
};

export default Biography;
