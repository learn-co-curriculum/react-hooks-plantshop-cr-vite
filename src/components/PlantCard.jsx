import React, { useState } from "react";

function PlantCard({ plant }) {
  // Track whether the plant is currently in stock
  const [instock, setInstock] = useState(true);
  // Display the plant image, name, price, and stock status
  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      {/* Show the appropriate button based on stock availability */}
      {instock ? (
        <button 
        className="primary" 
        onClick={() => setInstock(false)}
        >In Stock
        </button>
      ) : (
        <button>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;
