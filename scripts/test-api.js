const axios = require("axios");

// Base URL for the API
const API_BASE_URL = "http://localhost:3000/api/tasks";

// Example HTTP requests using axios
async function testAPIEndpoints() {
  console.log("🌐 Testing Task Manager API Endpoints\n");

  try {
    // Test 1: Create a new task
    console.log("1️⃣ Creating a new task...");
    const createResponse = await axios.post(API_BASE_URL, {
      title: "API Test Task",
      description: "Testing task creation via HTTP API",
      priority: "high",
      due_date: "2025-09-30",
      status: "pending",
    });
    console.log("✅ Created:", createResponse.data);
    const newTaskId = createResponse.data.taskId;

    // Test 2: Get all tasks
    console.log("\n2️⃣ Getting all tasks...");
    const getAllResponse = await axios.get(API_BASE_URL);
    console.log("📋 All tasks:", getAllResponse.data);

    // Test 3: Get specific task
    console.log("\n3️⃣ Getting specific task...");
    const getOneResponse = await axios.get(`${API_BASE_URL}/${newTaskId}`);
    console.log("🔍 Single task:", getOneResponse.data);

    // Test 4: Update task
    console.log("\n4️⃣ Updating task...");
    const updateResponse = await axios.put(`${API_BASE_URL}/${newTaskId}`, {
      status: "in_progress",
      description: "Updated via API test",
    });
    console.log("✏️ Updated:", updateResponse.data);

    // Test 5: Filter tasks by status
    console.log("\n5️⃣ Getting tasks by status...");
    const statusResponse = await axios.get(`${API_BASE_URL}?status=pending`);
    console.log("⏳ Pending tasks:", statusResponse.data);

    // Test 6: Delete task
    console.log("\n6️⃣ Deleting task...");
    const deleteResponse = await axios.delete(`${API_BASE_URL}/${newTaskId}`);
    console.log("🗑️ Deleted:", deleteResponse.data);

    console.log("\n🎉 All API tests completed successfully!");
  } catch (error) {
    if (error.response) {
      console.error("❌ API Error:", error.response.data);
    } else if (error.request) {
      console.error(
        "❌ Network Error: Make sure the server is running on http://localhost:3000"
      );
    } else {
      console.error("❌ Error:", error.message);
    }
  }
}

// Function to install axios if not available
async function installAxiosIfNeeded() {
  try {
    require("axios");
    return true;
  } catch (error) {
    console.log("📦 Installing axios for HTTP requests...");
    const { execSync } = require("child_process");
    execSync("npm install axios", { stdio: "inherit" });
    return true;
  }
}

// Main execution
async function main() {
  try {
    await installAxiosIfNeeded();
    await testAPIEndpoints();
  } catch (error) {
    console.error("Failed to run API tests:", error.message);
    console.log("\n💡 Make sure to:");
    console.log("   1. Start the server: npm start");
    console.log("   2. Check database connection");
    console.log("   3. Verify .env configuration");
  }
}

main();
