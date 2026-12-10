

import { extractPdfText } from "../services/pdfService.js";

export const uploadResume = async (req, res) => {
  try {
    // Check whether a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a resume PDF"
      });
    }

    // Validate actual PDF signature
    const pdfSignature = req.file.buffer
      .subarray(0, 5)
      .toString();

    if (pdfSignature !== "%PDF-") {
      return res.status(400).json({
        success: false,
        message: "Invalid PDF file"
      });
    }

    // Extract text
    const result = await extractPdfText(req.file.buffer);

    if (!result.text) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in PDF"
      });
    }

    // Send extracted information
    return res.status(200).json({
      success: true,
      message: "Resume uploaded successfully",
      data: {
        fileName: req.file.originalname,
        pages: result.pages,
        extractedText: result.text
      }
    });

  } catch (error) {
    console.error("Resume upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to process resume"
    });
  }
};
