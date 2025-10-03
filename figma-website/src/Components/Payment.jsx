import React from "react";
import "./Payment.css";

const plans = [
  {
    name: "Basic Weekly",
    price: "$20",
    features: ["1X Active task at a time", "Unlimited revision", "Top tier design", "Daily common tasks"],
  },
  {
    name: "Standard",
    price: "$50",
    features: ["Unlimited revision", "2-3 days turn around", "Dedicated project", "Work with senior designer"],
  },
  {
    name: "Growth",
    price: "$100",
    features: ["Fixed scope work", "1X Designer", "2 rounds of revisions", "Top tier design"],
  },
];

const Payment = () => {
  return (
    <section className="payment-section" id="payment">
      <div className="payment-container">
        <h2>Choose Your Plan</h2>
        <p>Select the perfect plan for your needs.</p>
        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div className="plan-card" key={index}>
              <h3>{plan.name}</h3>
              <p className="price">{plan.price}</p>
              <ul>
                {plan.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
              <button className="plan-btn">Subscribe</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Payment;
