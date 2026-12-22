const express = require("express");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = 5000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "Notes API is running",
    endpoints: {
      getAll: "GET /api/notes",
      getById: "GET /api/notes/:id",
      create: "POST /api/notes",
      update: "PUT /api/notes/:id",
      delete: "DELETE /api/notes/:id",
    },
  });
});

// Mount the note routes
app.use("/api/notes", noteRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Notes API running at http://localhost:${PORT}`);
});