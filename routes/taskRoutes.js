const express = require("express");
const TaskController = require("../controllers/taskController");

const router = express.Router();

// GET /api/tasks - Get all tasks with optional filtering
router.get("/", async (req, res) => {
  try {
    const filters = {};

    // Extract query parameters for filtering
    if (req.query.status) filters.status = req.query.status;
    if (req.query.priority) filters.priority = req.query.priority;
    if (req.query.due_date) filters.due_date = req.query.due_date;

    const result = await TaskController.getAllTasks(filters);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/tasks/:id - Get a specific task by ID
router.get("/:id", async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const result = await TaskController.getTaskById(taskId);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/tasks - Create a new task
router.post("/", async (req, res) => {
  try {
    const taskData = req.body;

    // Basic validation
    if (!taskData.title || taskData.title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const result = await TaskController.createTask(taskData);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT /api/tasks/:id - Update an existing task
router.put("/:id", async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const updateData = req.body;
    const result = await TaskController.updateTask(taskId, updateData);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete("/:id", async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const result = await TaskController.deleteTask(taskId);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/tasks/status/:status - Get tasks by status
router.get("/status/:status", async (req, res) => {
  try {
    const status = req.params.status;
    const result = await TaskController.getTasksByStatus(status);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/tasks/priority/:priority - Get tasks by priority
router.get("/priority/:priority", async (req, res) => {
  try {
    const priority = req.params.priority;
    const result = await TaskController.getTasksByPriority(priority);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
