# Phase 2 Code Challenge: Plantsy

## Demo

Use this gif as an example of how the app should work.

![Demo GIF](./demo.gif)

## Instructions

Welcome to Plantsy! You've been tasked with building out some features for the
admin side of a plant store. The designers have put together the components and
CSS. Now it's up to you to bring the features to life by adding stateful logic
as well as persisting data to the backend via our API.

Your job will be to make our app work according to the user stories you will
find the [Deliverables](#Deliverables) section.

## Setup

1. Run `npm install` in your terminal.
2. Run `npm run server`. This will run your backend on port `6001`.
3. In a new terminal, run `npm run dev`.

Make sure to open [http://localhost:6001/plants](http://localhost:6001/plants)
in the browser to verify that your backend is working before you proceed!

## Endpoints

The base URL for your backend is: `http://localhost:6001`

## Deliverables

As a user:

1. When the app starts, I can see all plants.
2. I can add a new plant to the page by submitting the form.
3. I can mark a plant as "sold out".
4. I can search for plants by their name and see a filtered list of plants.

### Endpoints for Core Deliverables

#### GET /plants

Example Response:

```json
[
  {
    "id": 1,
    "name": "Aloe",
    "image": "./images/aloe.jpg",
    "price": 15.99
  },
  {
    "id": 2,
    "name": "ZZ Plant",
    "image": "./images/zz-plant.jpg",
    "price": 25.98
  }
]
```

#### POST `/plants`

Required Headers:

```js
{
  "Content-Type": "application/json"
}
```

Request Object:

```json
{
  "name": "string",
  "image": "string",
  "price": number
}
```

Example Response:

```json
{
  "id": 1,
  "name": "Aloe",
  "image": "./images/aloe.jpg",
  "price": 15.99
}
```

## project overview
plantsy is a plant shop web applications built with React. it allows users to browse available plants,
add new plants, search for new plants by name, and manage plant stck availability.

## features
-View all available plants.
-Add new plants through the submission form.
-Mark plants as out of stock.
-Search for plants by name.

## technologies used 
-React
-Javascript
-HTML
-CSS
-Vite
-JSON server (Backend API)

## running the application
1. Install dependencies using `npm install`.
2. Start the backend using `npm run server`.
3. Open a second terminal.
4. Start the frontend using `npm run dev`.
5. Open the local URL provided by Vite in your browser.

## API Endpoints
The application uses JSON server to manage data.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/plants` | Retrieve all plants |
| POST | `/plants | Add a new plant |

## Application screenshot 
![Plantsy application showing the plant collection and stock availability](./screenshots/plantsy-app.png)