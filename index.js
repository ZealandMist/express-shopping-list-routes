const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const itemsRoutes = require('./routes/routes.js');

const ExpressError = require("./expressError")



// Middleware to parse JSON request bodies
app.use(express.json());
app.use('/items', itemsRoutes);


app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || "Internal Server Error";
  return res.status(status).json({ error: message });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;