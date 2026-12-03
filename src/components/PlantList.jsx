import React from "react";
import PlantCard from "./PlantCard";

function PlantList({ plants, searchTerm }) {
  // Filter plants by name using the search term
  const filteredPlants = plants.filter((plant) =>
  plant.name.toLowerCase().includes(searchTerm.toLowerCase())
);
// Display the filtered plants as individual plant cards
  return (
    <ul className="cards">{filteredPlants.map((plant) => (
      <PlantCard key={plant.id} plant={plant} />
    ))}</ul>
  );
}

export default PlantList;
