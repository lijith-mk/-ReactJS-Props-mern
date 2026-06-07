import React from "react";
import Card from "./components/Card";
import cardData from "./data/cardData";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h2>All the cards are here.</h2>

      <div className="card-container">
        {cardData.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            image={item.image}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;