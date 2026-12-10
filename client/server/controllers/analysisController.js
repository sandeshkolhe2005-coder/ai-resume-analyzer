
import { extractPdfText } from "../services/pdfService.js";
import { analyzeResumeWithGemini } from "../services/geminiService.js";

export const analyzeResume = async (req, res) => {
  try {
    // Validate uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload your resume PDF"
      });
    }

    // Validate PDF signature
    const signature = req.file.buffer
      .subarray(0, 5)
      .toString();

    if (signature !== "%PDF-") {
      return res.status(400).json({
        success: false,
        message: "Invalid PDF file"
      });
    }

    // Validate job description
    const jobDescription = req.body.jobDescription?.trim();

    if (!jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Please provide a job description"
      });
    }

    if (jobDescription.length < 50) {
      return res.status(400).json({
        success: false,
        message: "Job description must contain at least 50 characters"
      });
    }

    if (jobDescription.length > 12000) {
      return res.status(400).json({
        success: false,
        message: "Job description is too long"
      });
    }

    // Step 1: Extract resume text
    const pdfData = await extractPdfText(req.file.buffer);

    if (!pdfData.text) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in this PDF"
      });
    }

    // Limit input size to control AI usage
    const resumeText = pdfData.text.slice(0, 20000);

    // Step 2: Analyze using Gemini
    const analysis = await analyzeResumeWithGemini(
      resumeText,
      jobDescription
    );

    // Step 3: Return final result
    return res.status(200).json({
      success: true,
      message: "Resume analyzed successfully",

      data: {
        fileName: req.file.originalname,
        pages: pdfData.pages,
        extractedText: resumeText,
        analysis
      }
    });

  } catch (error) {
    console.error("Resume analysis error:", error);

    return res.status(502).json({
      success: false,
      message: "AI analysis failed. Please try again."
    });
  }
};
