import React from "react";
import { FaPlay } from "react-icons/fa";
import "./MoreYouTube.css";

const videos = [
  {
    title: "Beyond the Horizon",
    image: "/images/earth.webp",
  },
  {
    title: "The Iron Warrior",
    image: "/images/helmet.webp",
  },
  {
    title: "Fast Forwarded",
    image: "/images/mirror.webp",
  },
];

const MoreYouTube = () => {
  return (
    <div className="more-youtube">
      <div className="more-header">
        <div className="label">
          <img src="/images/yticon.png" alt="YouTube" />
          <h2>More YouTube Videos</h2>
        </div>
        <a href="#" className="view-all">
          → View All Videos
        </a>
      </div>

      <div className="video-grid">
        {videos.map((video, index) => (
          <div className="video-card" key={index}>
            <div className="video-thumb">
              <img src={video.image} alt={video.title} />
              <div className="moreYoutube-play-icon">
                <FaPlay />
              </div>
            </div>
            <h3>{video.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoreYouTube;
