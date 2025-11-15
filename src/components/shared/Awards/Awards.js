import React from "react";
import "./Awards.css";
import awards from "./AwardsData";

const Awards = () => {
  return (
    <div className="awards-container">
      {awards.map((award, index) => (
        <div className="award-box" key={index}>
          <div className="aw-img">
            <img src={award.icon} alt="award" />
          </div>
          <h3>{award.title}</h3>
          <p>{award.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Awards;
