import React, { useEffect, useState } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";
import { plantsUrl } from "./plantsApi";

function PlantPage() {
  const [plants, setPlants] = useState([]);
  const [query, setQuery] = useState("");
  const [loadError, setLoadError] = useState("");
  const [soldOutIds, setSoldOutIds] = useState(new Set());

  useEffect(() => {
    const controller = new AbortController();

    async function loadPlants() {
      try {
        const response = await fetch(plantsUrl, { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load plants.");
        const catalog = await response.json();
        if (controller.signal.aborted) return;

        // Keep plants that were saved while the initial catalog was loading.
        setPlants((current) => {
          const catalogIds = new Set(catalog.map((plant) => plant.id));
          return [...catalog, ...current.filter((plant) => !catalogIds.has(plant.id))];
        });
      } catch {
        if (!controller.signal.aborted) setLoadError("Could not load plants.");
      }
    }

    loadPlants();
    return () => controller.abort();
  }, []);

  function addPlant(plant) {
    setPlants((current) =>
      current.some((item) => item.id === plant.id) ? current : [...current, plant]
    );
  }

  function markSoldOut(id) {
    // Track stock above the cards so filtering does not reset it.
    setSoldOutIds((current) => new Set(current).add(id));
  }

  const searchTerm = query.trim().toLowerCase();
  const visiblePlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm)
  );

  return (
    <main>
      <NewPlantForm onAddPlant={addPlant} />
      <Search query={query} onQueryChange={setQuery} />
      {loadError && <p role="alert">{loadError}</p>}
      <PlantList
        plants={visiblePlants}
        soldOutIds={soldOutIds}
        onMarkSoldOut={markSoldOut}
      />
    </main>
  );
}

export default PlantPage;
