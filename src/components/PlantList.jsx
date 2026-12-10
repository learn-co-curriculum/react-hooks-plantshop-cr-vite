import React from "react";
import PlantCard from "./PlantCard";

function PlantList({ plants, soldOutIds, onMarkSoldOut }) {
  return (
    <ul className="cards">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          isSoldOut={soldOutIds.has(plant.id)}
          onMarkSoldOut={onMarkSoldOut}
        />
      ))}
    </ul>
  );
}

export default PlantList;
