import React from "react";
import "./YoutubeBanner.css";
import { FaYoutube, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

const YoutubeBanner = () => {
  return (
    <div className="youtube-banner">
      <div className="overlayy" />
      <div className="content">
        <div className="play-icon">
          <Link to="">
            <FaPlay />
          </Link>
        </div>
        <div className="text-section">
          <p className="youtube-label">
            <FaYoutube style={{ marginRight: "8px" }} />
            Latest On YouTube
          </p>
          <h1 className="title">The Descendant of Hope</h1>
          <p className="yt-description">
            Tellus tellus mattis pulvinar nulla euismod fermentum rhoncus sed
            vestibulum neque praesent pharetra ut fames viverra suscipit gravida
            dictumst volutpat ullamcorper lacus.
          </p>
        </div>
      </div>
    </div>
  );
};

export default YoutubeBanner;
