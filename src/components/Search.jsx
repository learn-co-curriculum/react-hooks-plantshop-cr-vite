import React from "react";
// Receive the search term and update function from the parent component
function Search({ searchTerm, setSearchTerm }) {
  // Render a controlled search input that updates as the user types
  return (
    <div className="searchbar">
      <label htmlFor="search">Search Plants:</label>
      <input
        type="text"
        id="search"
        placeholder="Type a name to search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default Search;
