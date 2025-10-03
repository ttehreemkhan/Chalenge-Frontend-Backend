import React from "react";
import "./Feature.css";
import mobileDevImg from "../assets/mobile3.jpg";
import mobileAppImg from "../assets/Bestimg.jpg";
import uiUxImg from "../assets/hp.jpeg"; 
import webDevImg from "../assets/images5.jpeg"; 

const Feature = () => {
  return (
    <section className="feature-section" id="feature">
      <div className="feature-container">
        <div className="feature-text">
          <h2>LETS WORK TOGETHER</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores placeat, sapiente eius commodi vitae illo reiciendis dicta dolor sequi molestiae.
          </p>
          <button className="feature-btn">Learn More</button>
        </div>
        <div className="feature-image">
          {/* Background image optional */}
        </div>
      </div>

      {/* Cards Section */}
      <div className="cards-container">
        <div className="card">
          <img src={mobileDevImg} alt="Mobile Development" />
          <h3>Mobile Development</h3>
          <p>Create responsive and modern mobile applications tailored to your needs.</p>
        </div>
        <div className="card">
          <img src={mobileAppImg} alt="Mobile App" />
          <h3>Mobile App Design</h3>
          <p>Design beautiful and user-friendly mobile applications for iOS & Android.</p>
        </div>
        <div className="card">
          <img src={uiUxImg} alt="UI/UX Design" />
          <h3>UI/UX Design</h3>
          <p>Create intuitive and attractive interfaces for web and mobile apps.</p>
        </div>
        <div className="card">
          <img src={webDevImg} alt="Web Development" />
          <h3>Web Development</h3>
          <p>Build fast, secure, and scalable websites using modern technologies.</p>
        </div>
      </div>
    </section>
  );
};

export default Feature;
