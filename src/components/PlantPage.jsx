import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
  // Store the list of plants fetched from the server
  const [plants, setPlants] = useState([]);
  // Store the search term entered by user
  const [searchTerm, setSearchTerm] =useState("");
  // Fetch all plants from the server when the component loads
  useEffect(() => {
    fetch("http://localhost:6001/plants")
    .then((res) => res.json())
    .then((data) => setPlants(data));
  }, []);
  // Add a newly created plant to the current plan list
  function handleAddPlant(newPlant) {
    setPlants([...plants, newPlant]);
  }
  return (
    <main>
      <NewPlantForm  onAddPlant={handleAddPlant} />
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <PlantList 
       plants={plants}
       searchTerm={searchTerm}
        />
    </main>
  );
}

export default PlantPage;
