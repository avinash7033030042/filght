const express = require("express");
const app = express();
const flightRoutes = require("./routes/flights");

app.use(express.json());
app.use("/flights", flightRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
