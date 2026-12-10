
import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadResume
} from "../controllers/resumeController.js";

import {
  analyzeResume
} from "../controllers/analysisController.js";

const router = express.Router();

// Existing PDF extraction endpoint
router.post(
  "/upload",
  upload.single("resume"),
  uploadResume
);

// New AI analysis endpoint
router.post(
  "/analyze",
  upload.single("resume"),
  analyzeResume
);

export default router;
