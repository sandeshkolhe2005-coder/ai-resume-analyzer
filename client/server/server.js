
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Resume Analyzer API is running"
  });
});

// Resume routes
app.use("/api/resumes", resumeRoutes);

// Handle upload and other middleware errors
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err instanceof Error &&
      err.message === "File too large") {
    return res.status(413).json({
      success: false,
      message: "File size must be less than 5 MB"
    });
  }

  if (err.message === "Only PDF files are allowed") {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
