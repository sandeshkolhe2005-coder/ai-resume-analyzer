
import multer from "multer";

// Store uploaded files temporarily in memory
const storage = multer.memoryStorage();

// Configure upload rules
const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  },

  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/pdf" &&
      file.originalname.toLowerCase().endsWith(".pdf")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  }
});

export default upload;
