import { useState, useEffect } from "react";
import "./App.css";

const API_URL =  "http://localhost:5000/api/tasks";

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // 1. Fetch all tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, []);

    async function fetchTasks() {
        try {
            setLoading(true);
            setError("");

            const res = await fetch(API_URL);
            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to fetch tasks");
            }

            if (result.success && Array.isArray(result.data)) {
                setTasks(result.data.filter(Boolean));
            }
        } catch (err) {
            setError(err.message || "Failed to connect backend.");
        } finally {
            setLoading(false);
        }
    }

    // 2. Add a new task (POST /api/tasks)
    async function handleAddTask(e) {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            setSubmitting(true);
            setError("");

            const res = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title: title.trim() }),
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to add task");
            }

            setTasks((prevTasks) => [...prevTasks, result.data]);
            setTitle("");
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    // 3. Toggle task completion (PATCH /api/tasks/:id)
    async function handleToggleTask(id) {
        try {
            setError("");

            const res = await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to update task");
            }

            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task && task.id === id ? result.data : task
                )
            );
        } catch (err) {
            setError(err.message);
        }
    }

    // 4. Delete a task
    async function handleDeleteTask(id) {
        try {
            setError("");

            const res = await fetch(`${API_URL}/${id}`,{
                method: "DELETE",
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Failed to delete task");
            }

            setTasks((prevTasks) =>
                prevTasks.filter((task) => task.id !== id)
            );
        } catch (err) {
            setError(err.message);
        }
    }

    // 5. Task statistics
    const validTasks = tasks.filter(
        (task) => task && typeof task === "object"
    );

    const completedTasks = tasks.filter(
        (task) => task.completed === true
    ).length;

    const pendingTasks = validTasks.length - completedTasks;

    const progress = validTasks.length > 0 ? Math.round((completedTasks / validTasks.length) * 100) : 0;

    return (
        <div className="app-container">

            {/* Header */}
            <header className="header">
                <div className="logo">
                    <span className="logo-icon"></span>
                    <span>TaskFlow</span>
                </div>

                <span className="header-label">MERN Task Manager</span>
            </header>

            <main className="main-content">

                {/* Welcome Section */}
                <section className="welcome-section">
                    <div>
                        <p className="greeting">YOUR PRODUCTIVITY SPACE</p>
                        <h1>Manage your tasks.</h1>
                        <p className="welcome-text">
                            stay organized, focus on what matters,
                            and get things done.
                        </p>
                    </div>

                    <div className="date-card">
                        <span>Today's Date</span>
                        <strong>
                            {new Date().toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                "year": "numeric",
                            })}
                        </strong>
                    </div>
                </section>

                {/* statistics */}
                <section className="stats-grid">
                    
                    <div className="stat-card">
                        <div className="stat-icon total-icon">📋</div>
                        <div>
                            <p>Total Tasks</p>
                            <h2>{tasks.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon completed-icon">✓</div>
                        <div>
                            <p>Completed</p>
                            <h2>{completedTasks}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon pending-icon">◷</div>
                        <div>
                            <p>Pending</p>
                            <h2>{pendingTasks}</h2>
                        </div>
                    </div>

                </section>

                {/* Progress */}
                <section className="progress-card">
                    <div className="progress-header">
                        <div>
                            <h3>Overall Progress</h3>
                            <p>Keep going! You're making progress.</p>
                        </div>

                        <strong>{progress}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    <p className="progress-footer">
                        {completedTasks} of {tasks.length} task completed
                    </p>
                </section>

                {/* Add Task */}
                <section className="task-section">

                    <div className="section-heading">
                        <div>
                            <h2>My Tasks</h2>
                            <p>Organixe your day, one task at a time.</p>
                        </div>
                    </div>

                    <form onSubmit={handleAddTask} className="task-form">
                        <input
                            type="text"
                            placeholder="What needs to be done?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <button
                            type="submit"
                            disabled={submitting || !title.trim()}
                        >
                            {submitting ? "Adding..." : "+ Add Task"}
                        </button>
                    </form>

                    {/* Error */}
                    {error && (
                        <div className="error-message">
                             ⚠ {error}
                        </div>
                    )}

                    {/* Task List */}
                    <div className="task-list">

                        {loading ? (
                            <div className="empty-state">
                                <div className="loader"></div>
                                <p>Loading your tasks...</p>
                            </div>    
                        ) : tasks.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">📝</div>
                                <h3>No tasks yet</h3>
                                <p>Add your first task and get started!</p>
                            </div>
                        ) : (
                            tasks.map((task) => (
                                <div
                                    className={`task-item ${task.completed ? "task-completed" : ""}`}
                                    key={task.id}
                                >

                                    <button
                                        className={`check-button ${ task.completed ? "checked" : ""}`}
                                        onClick={() => handleToggleTask(task.id)}
                                        aria-label="Toggle task completion"
                                        type="button"
                                    >
                                        {task.completed ? "✅" : "⬜"}
                                    </button>

                                    <div className="task-details">
                                        <h3>{task.title}</h3>

                                        <span className={task.completed ? "status-completed" : "status-pending"}>
                                            {task.completed ? "completed" : "In Progress"}
                                        </span>
                                    </div>

                                    <button
                                        className="delete-button"
                                        onClick={() => handleDeleteTask(task.id)}
                                        aria-label="Delete task"
                                        type="button" 
                                    >
                                        🗑
                                    </button>
                                </div>
                            ))
                        )}

                    </div>
                </section>
            </main>

            {/*Footer*/}
            <footer className="footer">
                <p>Built with React & Express.js</p>
                <p>TaskFlow © {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
}
