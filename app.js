const express = require("express");
const { testConnection } = require("./config/database");
const taskRoutes = require("./routes/taskRoutes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware (for frontend integration)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

// Routes
app.use("/api/tasks", taskRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Task Manager API",
    version: "1.0.0",
    endpoints: {
      "GET /api/tasks":
        "Get all tasks (supports ?status, ?priority, ?due_date filters)",
      "GET /api/tasks/:id": "Get task by ID",
      "POST /api/tasks": "Create new task",
      "PUT /api/tasks/:id": "Update task by ID",
      "DELETE /api/tasks/:id": "Delete task by ID",
      "GET /api/tasks/status/:status": "Get tasks by status",
      "GET /api/tasks/priority/:priority": "Get tasks by priority",
    },
  });
});

// Health check endpoint
app.get("/health", async (req, res) => {
  try {
    const dbConnected = await testConnection();
    res.status(200).json({
      status: "OK",
      database: dbConnected ? "Connected" : "Disconnected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "Error",
      database: "Disconnected",
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server
async function startServer() {
  try {
    // Test database connection before starting server
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.error(
        "Failed to connect to database. Please check your configuration."
      );
      process.exit(1);
    }

    app.listen(PORT, () => {
      console.log(`\n🚀 Task Manager API is running!`);
      console.log(`📍 Server: http://localhost:${PORT}`);
      console.log(`🏥 Health: http://localhost:${PORT}/health`);
      console.log(`📋 API Docs: http://localhost:${PORT}/`);
      console.log(`\n📊 Available endpoints:`);
      console.log(`   GET    /api/tasks`);
      console.log(`   GET    /api/tasks/:id`);
      console.log(`   POST   /api/tasks`);
      console.log(`   PUT    /api/tasks/:id`);
      console.log(`   DELETE /api/tasks/:id`);
      console.log(`   GET    /api/tasks/status/:status`);
      console.log(`   GET    /api/tasks/priority/:priority`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
