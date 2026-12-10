const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 1. Custom Logger Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
})

// Database
let tasks = [
    { id: 1, title: "Revise Express middleware", completed: true},
    { id: 2, title: "Build React frontend on Day 6", completed: false},
];

// 2. GET
app.get("/api/tasks", (req, res) => {
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

// 3. POST
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;
    if (!title || title.trim() === "") {
        return res.status(400).json({ success: false, message: "Task title is required"});
    }
    const newTask = { id: Date.now(), title: title.trim(), completed: false};
    tasks.push(newTask);
    res.status(201).json({ success: true, date: newTask});
});

// 4. PATCH
app.patch("/api/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }
    task.completed = !task.completed;

    res.status(200).json({
        success: true,
        data: task
    });
});

// 5. DELETE
app.delete("api/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const initiaLength = tasks.length;
    tasks = tasks.filter(task => task.id !== taskId);

    if (tasks.length === initiaLength) {
        return res.status(400),json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200),json({
        success: true,
        message: "Task deleted successfully",
        data: tasks
    });
});

// 404 Not Found
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});