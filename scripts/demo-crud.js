const TaskController = require("../controllers/taskController");

async function demonstrateCRUD() {
  console.log("🔧 Task Manager CRUD Operations Demo\n");

  try {
    // CREATE - Add new tasks
    console.log("📝 CREATE Operations:");
    console.log("-------------------");

    const newTask1 = await TaskController.createTask({
      title: "Implement user authentication",
      description: "Add login and registration functionality",
      priority: "high",
      due_date: "2025-09-25",
      status: "pending",
    });
    console.log("✅ Created task 1:", newTask1);

    const newTask2 = await TaskController.createTask({
      title: "Write unit tests",
      description: "Create comprehensive test suite",
      priority: "medium",
      due_date: "2025-09-28",
    });
    console.log("✅ Created task 2:", newTask2);

    // READ - Get all tasks
    console.log("\n📖 READ Operations:");
    console.log("------------------");

    const allTasks = await TaskController.getAllTasks();
    console.log("📋 All tasks:", allTasks);

    // READ - Get task by ID
    const singleTask = await TaskController.getTaskById(1);
    console.log("🔍 Task by ID (1):", singleTask);

    // READ - Get tasks by status
    const pendingTasks = await TaskController.getTasksByStatus("pending");
    console.log("⏳ Pending tasks:", pendingTasks);

    // READ - Get tasks by priority
    const highPriorityTasks = await TaskController.getTasksByPriority("high");
    console.log("🔥 High priority tasks:", highPriorityTasks);

    // UPDATE - Modify existing tasks
    console.log("\n✏️ UPDATE Operations:");
    console.log("--------------------");

    const updatedTask = await TaskController.updateTask(1, {
      status: "in_progress",
      description:
        "Updated: Add login, registration, and password reset functionality",
    });
    console.log("🔄 Updated task:", updatedTask);

    // READ - Verify update
    const verifyUpdate = await TaskController.getTaskById(1);
    console.log("✅ Verified update:", verifyUpdate);

    // UPDATE - Change priority
    const priorityUpdate = await TaskController.updateTask(2, {
      priority: "high",
      due_date: "2025-09-26",
    });
    console.log("📈 Priority updated:", priorityUpdate);

    // DELETE - Remove a task
    console.log("\n🗑️ DELETE Operations:");
    console.log("--------------------");

    // First, let's see all current tasks
    const beforeDelete = await TaskController.getAllTasks();
    console.log("📋 Tasks before deletion:", beforeDelete.count, "tasks");

    // Delete a task (let's delete task with ID 3 if it exists)
    const deleteResult = await TaskController.deleteTask(3);
    console.log("🗑️ Delete result:", deleteResult);

    // Verify deletion
    const afterDelete = await TaskController.getAllTasks();
    console.log("📋 Tasks after deletion:", afterDelete.count, "tasks");

    // Try to get deleted task (should fail)
    const deletedTaskCheck = await TaskController.getTaskById(3);
    console.log("❌ Checking deleted task:", deletedTaskCheck);

    console.log("\n🎉 CRUD Demo completed successfully!");
  } catch (error) {
    console.error("❌ Demo failed:", error.message);
  }
}

// Run the demo
demonstrateCRUD();
