import React, { useState } from "react";

function NewPlantForm({ onAddPlant }) {
  // Store the values entered into the new plant form
  const [formData, setFormData] = useState({
    name:"",
    image:"",
    price:""
  });
  // Handle form submission and prevent the page from refreshing
  function handleSubmit(e) {
    e.preventDefault();
    // Send the new plant details to the server using a POST request
    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
    .then((res) => res.json())
    .then((newPlant) => {
      // Add the saved plant to the list and clear the form 
      onAddPlant(newPlant);
      setFormData({
      name:"",
      image:"",
      price:""
    });
  });
}
  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name" value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value})
        } 
        />
        <input type="text" name="image" placeholder="Image URL" value={formData.image}
        onChange={(e) =>
          setFormData({ ...formData, image: e.target.value })
        }
        />
        <input type="number" name="price" step="0.01" placeholder="Price" value={formData.price}
        onChange={(e) =>
          setFormData({ ...formData, price: (e.target.value)})
        }
        />
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
