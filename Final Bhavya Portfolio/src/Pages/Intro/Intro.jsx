import React from "react";
import "./intro.css";

const Intro = ({ hide }) => {
  return (
    <div className={`intro-container ${hide ? "fade-out" : ""}`}>
      {/* GRID BACKGROUND */}
      <div className="grid"></div>

      {/* MAIN CONTENT */}
      <div className="content">
        <h1 className="heading">
          BHAVYA SREE GADDAM
        </h1>

        <div className="green-line"></div>

        <p className="sub-text">
          WELCOME TO MY PORTFOLIO
        </p>
      </div>
    </div>
  );
};

export default Intro;