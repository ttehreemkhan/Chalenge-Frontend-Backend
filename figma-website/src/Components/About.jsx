import React from "react";
import "./About.css";
import img1 from "../assets/figma2.png";
import img2 from "../assets/figma3.png";
import img3 from "../assets/figma4.png";
import img4 from "../assets/figma6.png";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <h2>About Me</h2>
        <p>
          I am a passionate web developer, focused on creating beautiful and
          functional websites. Here are some highlights:
        </p>
        <div className="about-images-scroll">
          <div className="about-img"><img src={img1} alt="About 1" /></div>
          <div className="about-img"><img src={img2} alt="About 2" /></div>
          <div className="about-img"><img src={img3} alt="About 3" /></div>
          <div className="about-img"><img src={img4} alt="About 4" /></div>
        </div>
      </div>
    </section>
  );
};

export default About;
