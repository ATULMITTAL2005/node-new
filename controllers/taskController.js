const { executeQuery } = require("../config/database");

class TaskController {
  // CREATE - Add a new task
  static async createTask(taskData) {
    try {
      const { title, description, priority, due_date, status } = taskData;

      // Validate required fields
      if (!title) {
        throw new Error("Title is required");
      }

      const query = `
                INSERT INTO tasks (title, description, priority, due_date, status)
                VALUES (?, ?, ?, ?, ?)
            `;

      const params = [
        title,
        description || null,
        priority || "medium",
        due_date || null,
        status || "pending",
      ];

      const result = await executeQuery(query, params);

      return {
        success: true,
        message: "Task created successfully",
        taskId: result.insertId,
        data: {
          id: result.insertId,
          title,
          description,
          priority: priority || "medium",
          due_date,
          status: status || "pending",
        },
      };
    } catch (error) {
      throw new Error(`Failed to create task: ${error.message}`);
    }
  }

  // READ - Get all tasks with optional filtering
  static async getAllTasks(filters = {}) {
    try {
      let query = "SELECT * FROM tasks";
      let params = [];
      let whereConditions = [];

      // Add filters if provided
      if (filters.status) {
        whereConditions.push("status = ?");
        params.push(filters.status);
      }

      if (filters.priority) {
        whereConditions.push("priority = ?");
        params.push(filters.priority);
      }

      if (filters.due_date) {
        whereConditions.push("due_date = ?");
        params.push(filters.due_date);
      }

      if (whereConditions.length > 0) {
        query += " WHERE " + whereConditions.join(" AND ");
      }

      query += " ORDER BY created_at DESC";

      const tasks = await executeQuery(query, params);

      return {
        success: true,
        message: "Tasks retrieved successfully",
        count: tasks.length,
        data: tasks,
      };
    } catch (error) {
      throw new Error(`Failed to retrieve tasks: ${error.message}`);
    }
  }

  // READ - Get a single task by ID
  static async getTaskById(taskId) {
    try {
      if (!taskId) {
        throw new Error("Task ID is required");
      }

      const query = "SELECT * FROM tasks WHERE id = ?";
      const tasks = await executeQuery(query, [taskId]);

      if (tasks.length === 0) {
        return {
          success: false,
          message: "Task not found",
          data: null,
        };
      }

      return {
        success: true,
        message: "Task retrieved successfully",
        data: tasks[0],
      };
    } catch (error) {
      throw new Error(`Failed to retrieve task: ${error.message}`);
    }
  }

  // UPDATE - Update an existing task
  static async updateTask(taskId, updateData) {
    try {
      if (!taskId) {
        throw new Error("Task ID is required");
      }

      // Check if task exists
      const existingTask = await this.getTaskById(taskId);
      if (!existingTask.success) {
        return existingTask;
      }

      const allowedFields = [
        "title",
        "description",
        "priority",
        "due_date",
        "status",
      ];
      const updateFields = [];
      const params = [];

      // Build dynamic update query
      Object.keys(updateData).forEach((field) => {
        if (allowedFields.includes(field) && updateData[field] !== undefined) {
          updateFields.push(`${field} = ?`);
          params.push(updateData[field]);
        }
      });

      if (updateFields.length === 0) {
        throw new Error("No valid fields to update");
      }

      // Add task ID to params
      params.push(taskId);

      const query = `UPDATE tasks SET ${updateFields.join(", ")} WHERE id = ?`;
      const result = await executeQuery(query, params);

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "Task not found or no changes made",
        };
      }

      // Get updated task
      const updatedTask = await this.getTaskById(taskId);

      return {
        success: true,
        message: "Task updated successfully",
        data: updatedTask.data,
      };
    } catch (error) {
      throw new Error(`Failed to update task: ${error.message}`);
    }
  }

  // DELETE - Delete a task by ID
  static async deleteTask(taskId) {
    try {
      if (!taskId) {
        throw new Error("Task ID is required");
      }

      // Check if task exists
      const existingTask = await this.getTaskById(taskId);
      if (!existingTask.success) {
        return existingTask;
      }

      const query = "DELETE FROM tasks WHERE id = ?";
      const result = await executeQuery(query, [taskId]);

      if (result.affectedRows === 0) {
        return {
          success: false,
          message: "Task not found",
        };
      }

      return {
        success: true,
        message: "Task deleted successfully",
        data: existingTask.data,
      };
    } catch (error) {
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  }

  // UTILITY - Get tasks by status
  static async getTasksByStatus(status) {
    try {
      const validStatuses = [
        "pending",
        "in_progress",
        "completed",
        "cancelled",
      ];
      if (!validStatuses.includes(status)) {
        throw new Error(
          "Invalid status. Valid statuses: " + validStatuses.join(", ")
        );
      }

      return await this.getAllTasks({ status });
    } catch (error) {
      throw new Error(`Failed to retrieve tasks by status: ${error.message}`);
    }
  }

  // UTILITY - Get tasks by priority
  static async getTasksByPriority(priority) {
    try {
      const validPriorities = ["low", "medium", "high"];
      if (!validPriorities.includes(priority)) {
        throw new Error(
          "Invalid priority. Valid priorities: " + validPriorities.join(", ")
        );
      }

      return await this.getAllTasks({ priority });
    } catch (error) {
      throw new Error(`Failed to retrieve tasks by priority: ${error.message}`);
    }
  }
}

module.exports = TaskController;
