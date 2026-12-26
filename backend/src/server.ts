import "dotenv/config";
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes.js";
import router from "./routes/roleRoutes.js";
import perroute from "./routes/Permission.js";
import CreateBranch from "./routes/Branch.js";
import Document from "./routes/Document.js";
import customercreate from "./routes/customercrete.js";
process.env.TZ = "Asia/Kolkata";
const app = express();
const PORT = Number(process.env.PORT ?? 5000);
// Add security headers to responses.
app.use(helmet());
// Allow API requests from the React frontend.
app.use(cors({origin: "http://localhost:5173",}));
// Parse incoming JSON request bodies.
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api",perroute);
app.use("/api", router);
app.use("/api", CreateBranch);
app.use("/api", Document);
app.use("/api", customercreate);
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Micro-banking backend is running",
  });
});
  




// Connect to MongoDB and then start the server.
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}
startServer();
console.log("Timezone:", process.env.TZ);
