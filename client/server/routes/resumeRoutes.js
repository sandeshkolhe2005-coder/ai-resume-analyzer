
import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadResume } from "../controllers/resumeController.js";

const router = express.Router();

// Upload resume API
router.post(
  "/upload",
  upload.single("resume"),
  uploadResume
);

export default router;
