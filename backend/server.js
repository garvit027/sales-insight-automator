import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import uploadRoutes from "./routes/uploadRoutes.js";
import { connectDB } from "./services/dbService.js";
import { setupSwagger } from "./swagger.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
setupSwagger(app);

const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());
app.use(helmet());

const limiter = rateLimit({
windowMs: 15 * 60 * 1000,
max: 100
});

app.use(limiter);

app.get("/", (req, res) => {
res.json({ message: "AI Sales Insight Automator API Running 🚀" });
});

app.use("/api", uploadRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Global Error Handler caught:", err);
  res.status(500).json({ 
    error: "Internal Server Error", 
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
