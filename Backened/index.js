import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./databse/db.js";
import userRoutes from "./routes/user.routes.js";
import expenseRoute from "./routes/expense.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS setup
const corsOptions = {
    origin: "http://localhost:5173", // Make sure this matches your frontend
    credentials: true
};
app.use(cors(corsOptions));

// Routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/expense", expenseRoute);

// Start server after DB is connected
(async () => {
    try {
        await connectDB(); // Wait for DB to connect
        app.listen(PORT, () => {
            console.log(`✅ Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error(" Failed to connect to database:", error);
        process.exit(1);
    }
})();
