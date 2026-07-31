import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./config/db";
import "./config/cloudinary";
import userRoutes from "./routes/user.routes";
import groupRoutes from "./routes/group.routes";
import topicRoutes from "./routes/topic.routes";
import homeworkRoutes from "./routes/homework.routes";
import submissionRoutes from "./routes/submission.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.CLERK_SECRET_KEY || !process.env.CLERK_PUBLISHABLE_KEY) {
  console.error("CLERK KEYS MISSING! Check your .env file.");
  process.exit(1);
}

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI MISSING! Check your .env file.");
  process.exit(1);
}

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(
  clerkMiddleware({
    secretKey: process.env.CLERK_SECRET_KEY,
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
  })
);

app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/groups/:groupId/topics", topicRoutes);
app.use("/api/groups/:groupId/homeworks", homeworkRoutes);
app.use("/api/submissions", submissionRoutes);

app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
