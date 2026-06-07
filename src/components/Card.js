import React from "react";
import "./Card.css";

const Card = ({ title, image, description }) => {
  return (
    <div className="card">
      <div className="card-content">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;