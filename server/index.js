//////////////////////////
// Imports
//////////////////////////

const path = require("path");
const express = require("express");

//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, "../frontend");
const app = express();
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, ".env") });
console.log(process.env.API_KEY);

//////////////////////////
// Middleware/Controllers
//////////////////////////

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const getGifs = async (req, res) => {
  try {
    const GIPHY_API_KEY = process.env.API_KEY;
    const url = `https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${GIPHY_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}.`);
    }
    const data = await response.json();
    res.send(data);
  } catch (error) {
    console.log("Error caught!" + error.message);
    res.status(503).send(error);
  }
};

app.get("/api/gifs", getGifs);
//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`));
