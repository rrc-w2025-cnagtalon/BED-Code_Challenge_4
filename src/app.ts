import express, { Express } from "express";
<<<<<<< HEAD
import projectRoutes from "./api/v1/routes/projectRoutes";
import morgan from "morgan";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
=======
>>>>>>> 1a75c6f7cdd3b5e141c10bd12637bfab31537327

// Initialize Express application
const app: Express = express();

<<<<<<< HEAD
// Use Morgan for HTTP request logging
app.use(morgan("combined"));
app.use(express.json());

=======
>>>>>>> 1a75c6f7cdd3b5e141c10bd12637bfab31537327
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

<<<<<<< HEAD
app.use("/api/v1", projectRoutes);

app.use("/api/v1/admin", adminRoutes);

app.use(errorHandler);


=======
>>>>>>> 1a75c6f7cdd3b5e141c10bd12637bfab31537327
export default app;