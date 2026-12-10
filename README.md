# Plantsy

Plantsy is a React inventory page for a plant shop. It loads the catalog from JSON Server when the page opens and saves new plants submitted through the form.

## Screenshot

![Plantsy catalog with the Aloe marked out of stock](./plantsy-screenshot.png)

## Run locally

1. Install dependencies with `npm ci`.
2. Run `npm run server` to start the API at `http://localhost:6001/plants`.
3. In a second terminal, run `npm run dev` and open the URL printed by Vite (usually `http://localhost:5173`).

On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

## Use the app

- Fill in the plant name, image URL, and price, then select **Add Plant**. The saved plant appears in the catalog and remains after a reload.
- Select **In Stock** on a plant card to mark it **Out of Stock** for the current page session. The status survives searching and resets on reload.
- Type part of a plant name to filter the catalog, regardless of case. Clear the search field to show all plants again.

## Component design

| Component | State and props |
| --- | --- |
| `PlantPage` | Owns the catalog, search query, and sold-out IDs. Loads the catalog with `useEffect` and derives the visible list. |
| `NewPlantForm` | Owns save and error feedback. Posts the form values and passes the saved record back through `onAddPlant`. |
| `Search` | Receives the current query and reports input through `onQueryChange`. |
| `PlantList` | Receives the visible plants, sold-out IDs, and stock callback. Renders a card for each plant. |
| `PlantCard` | Receives a plant and its stock status, and reports clicks through `onMarkSoldOut`. |

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/plants` | Read the catalog from `db.json`. |
| POST | `/plants` | Save a JSON object containing a string `name`, a string `image`, and a numeric `price`. The response includes the generated ID. |

## Tests

Run `npm run test -- --run` for a single Vitest run.
