import React from "react";
import Navbar from "./Components/Navbar.jsx";
import Home from "./Components/Home.jsx";
import Feature from "./Components/Feature.jsx";
import About from "./Components/About.jsx";
import Payment from "./Components/Payment.jsx";
import ContactUs from "./Components/ContactUs.jsx";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="sections">
        <Home />
        <Feature />
        <About />
        <Payment />
        <ContactUs />
      </div>
    </div>
  );
}

export default App;
