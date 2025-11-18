// server.js

const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const API_KEY = "679b913ddb014617bcc93a0bb89ee1ee";

// ------------------ HOME ROUTE ------------------
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}`
    );

    res.render("index", { news: response.data.articles });
  } catch (error) {
    console.error("Error fetching news:", error.message);
    res.status(500).send("Error fetching news.");
  }
});

// ------------------ SEARCH ROUTE ------------------
app.get("/search", async (req, res) => {
  try {
    const searchTerm = req.query.search || "";

    const response = await axios.get(
      `https://newsapi.org/v2/everything?q=${searchTerm}&apiKey=${API_KEY}`
    );

    res.render("index", { news: response.data.articles });
  } catch (error) {
    console.error("Error fetching search results:", error.message);
    res.status(500).send("Error fetching search results.");
  }
});

// ------------------ SORT BY DATE ------------------
app.get("/sort-by-date", async (req, res) => {
  try {
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}`
    );

    const sortedData = response.data.articles.sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );

    res.render("index", { news: sortedData });
  } catch (error) {
    console.error("Error sorting articles:", error.message);
    res.status(500).send("Error sorting articles.");
  }
});

// ------------------ NEWS BY DATE ------------------
app.get("/news-by-date", async (req, res) => {
  try {
    const date = req.query.date; // format: YYYY-MM-DD
    console.log("Requested date:", date);

    const response = await axios.get(
      `https://newsapi.org/v2/everything?from=${date}&to=${date}&sortBy=popularity&apiKey=${API_KEY}`
    );

    res.render("index", { news: response.data.articles });
  } catch (error) {
    console.error("Error fetching news by date:", error.message);
    res.status(500).send("Error fetching news by date.");
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
