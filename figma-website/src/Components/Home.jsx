import React from "react";
import "./Home.css";
import videoBg from "../assets/Figmooo.mp4";

const Home = () => {
  return (
    <section id="home" className="hero">
      <video className="background-video" autoPlay loop muted>
        <source src={videoBg} type="video/mp4" />
      </video>
      <div className="hero-inner">
        <div className="hero-left">
          <h1 className="hero-title">
            WE ARE AN <br /> <span>WINNING</span> <br /> DIGITAL AGENCY
          </h1>
          <p className="hero-sub">
            We craft digital solutions that elevate your brand and engage your audience.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Explore Work</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
