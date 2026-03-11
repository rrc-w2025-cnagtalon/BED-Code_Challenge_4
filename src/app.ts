import express, { Express } from "express";
import projectRoutes from "./api/v1/routes/projectRoutes";
import morgan from "morgan";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";


// Initialize Express application
const app: Express = express();

// Use Morgan for HTTP request logging
app.use(morgan("combined"));
app.use(express.json());

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

app.use("/api/v1", projectRoutes);

app.use("/api/v1/admin", adminRoutes);

app.use(errorHandler);

export default app;