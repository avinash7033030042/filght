const express = require("express");
const router = express.Router();

let flights = [
  { id: 1, from: "Delhi", to: "Mumbai", price: 5000 },
  { id: 2, from: "Bangalore", to: "Chennai", price: 3000 }
];

// GET all flights
router.get("/", (req, res) => {
  res.json(flights);
});

// GET flight by id
router.get("/:id", (req, res) => {
  const flight = flights.find(f => f.id === parseInt(req.params.id));
  if (!flight) return res.status(404).json({ message: "Flight not found" });
  res.json(flight);
});

// POST new flight
router.post("/", (req, res) => {
  const newFlight = {
    id: flights.length + 1,
    ...req.body
  };
  flights.push(newFlight);
  res.status(201).json(newFlight);
});

module.exports = router;
