# Task Manager with MySQL and Node.js

A complete CRUD (Create, Read, Update, Delete) application for managing tasks using Node.js, Express.js, and MySQL.

## Features

- ✅ **Complete CRUD Operations**

  - Create new tasks
  - Read all tasks or filter by status/priority
  - Update existing tasks
  - Delete tasks

- 🗃️ **Task Properties**

  - `id` - Auto-incrementing primary key
  - `title` - Task title (required)
  - `description` - Detailed task description
  - `priority` - Low, Medium, High
  - `due_date` - Task deadline
  - `status` - Pending, In Progress, Completed, Cancelled
  - `created_at` - Timestamp when task was created
  - `updated_at` - Timestamp when task was last modified

- 🌐 **RESTful API**
  - GET, POST, PUT, DELETE endpoints
  - JSON request/response format
  - Error handling and validation

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn package manager

## Installation

1. **Clone or download the project**

   ```bash
   cd "e:\node new"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Edit the `.env` file with your MySQL credentials:

   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=task_manager
   DB_PORT=3306
   PORT=3000
   ```

4. **Initialize the database**

   ```bash
   npm run init-db
   ```

5. **Start the server**

   ```bash
   npm start
   ```

   Or for development with auto-restart:

   ```bash
   npm run dev
   ```

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint                        | Description           |
| ------ | ------------------------------- | --------------------- |
| GET    | `/api/tasks`                    | Get all tasks         |
| GET    | `/api/tasks/:id`                | Get task by ID        |
| POST   | `/api/tasks`                    | Create new task       |
| PUT    | `/api/tasks/:id`                | Update task           |
| DELETE | `/api/tasks/:id`                | Delete task           |
| GET    | `/api/tasks/status/:status`     | Get tasks by status   |
| GET    | `/api/tasks/priority/:priority` | Get tasks by priority |

### Query Parameters

- **GET `/api/tasks`** supports filtering:
  - `?status=pending` - Filter by status
  - `?priority=high` - Filter by priority
  - `?due_date=2025-09-25` - Filter by due date

## Usage Examples

### 1. Create a Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive docs",
    "priority": "high",
    "due_date": "2025-09-25",
    "status": "pending"
  }'
```

### 2. Get All Tasks

```bash
curl http://localhost:3000/api/tasks
```

### 3. Get Task by ID

```bash
curl http://localhost:3000/api/tasks/1
```

### 4. Update a Task

```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress",
    "priority": "high"
  }'
```

### 5. Delete a Task

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

### 6. Filter Tasks

```bash
# Get pending tasks
curl http://localhost:3000/api/tasks?status=pending

# Get high priority tasks
curl http://localhost:3000/api/tasks?priority=high

# Get tasks by status endpoint
curl http://localhost:3000/api/tasks/status/completed
```

## Running the Demo

To see all CRUD operations in action:

```bash
node scripts/demo-crud.js
```

## Project Structure

```
task-manager/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── taskController.js    # CRUD operations logic
├── routes/
│   └── taskRoutes.js        # API route definitions
├── scripts/
│   ├── database-schema.sql  # SQL schema
│   ├── init-database.js     # Database initialization
│   └── demo-crud.js         # CRUD demo script
├── .env                     # Environment variables
├── app.js                   # Main application file
└── package.json             # Project dependencies
```

## Database Schema

```sql
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    due_date DATE,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm run init-db` - Initialize database and create tables
- `node scripts/demo-crud.js` - Run CRUD operations demo

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request** - Invalid input data
- **404 Not Found** - Task not found
- **500 Internal Server Error** - Server/database errors

## Health Check

Check if the API and database are running:

```bash
curl http://localhost:3000/health
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
