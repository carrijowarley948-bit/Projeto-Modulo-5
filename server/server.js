const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const FILE = path.join(__dirname, "cartas.json");

let cards = JSON.parse(fs.readFileSync(FILE, "utf8"));

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

function saveCards() {
  fs.writeFileSync(FILE, JSON.stringify(cards, null, 2));
}