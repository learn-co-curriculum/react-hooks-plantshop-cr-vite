import React, { useState } from "react";
import { plantsUrl } from "./plantsApi";

function NewPlantForm({ onAddPlant }) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSaving) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const image = fields.get("image").trim();
    const price = form.elements.price.valueAsNumber;
    if (!name || !image || !Number.isFinite(price) || price < 0) {
      setError("Enter a plant name, image URL, and a valid price.");
      return;
    }

    setError("");
    setIsSaving(true);
    try {
      const response = await fetch(plantsUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image, price }),
      });
      if (!response.ok) throw new Error("Could not save the plant.");

      // Use the saved record so React can key the card by its server ID.
      onAddPlant(await response.json());
      form.reset();
    } catch {
      setError("Could not save the plant. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name" aria-label="Plant name" required readOnly={isSaving} />
        <input type="text" name="image" placeholder="Image URL" aria-label="Image URL" required readOnly={isSaving} />
        <input type="number" name="price" step="0.01" min="0" placeholder="Price" aria-label="Price" required readOnly={isSaving} />
        <button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : "Add Plant"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default NewPlantForm;
