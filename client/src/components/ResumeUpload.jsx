import { useRef, useState } from "react";
import axios from "axios";

import {
  UploadCloud,
  FileText,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  X,
  FileCheck2,
  RotateCcw,
  ArrowRight,
  Zap
} from "lucide-react";

import "./resumeUploads.css";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef(null);

  // Validate and select file
  const selectFile = (selectedFile) => {
    setError("");
    setResult(null);

    if (!selectedFile) return;

    const isPDF =
      selectedFile.type === "application/pdf" &&
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setFile(null);
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      setError("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  // File input handler
  const handleFileChange = (event) => {
    selectFile(event.target.files[0]);
  };

  // Drag and drop handlers
  const handleDragOver = (event) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);

    selectFile(event.dataTransfer.files[0]);
  };

  // Upload resume
   
const handleUpload = async () => {
  if (!file) {
    setError("Please upload your resume first.");
    return;
  }

  if (jobDescription.trim().length < 50) {
    setError("Please enter a job description of at least 50 characters.");
    return;
  }

  const formData = new FormData();

  formData.append("resume", file);
  formData.append("jobDescription", jobDescription);

  try {
    setLoading(true);
    setError("");
    setResult(null);

    const response = await axios.post(
      "http://localhost:5000/api/resumes/analyze",
      formData
    );

    setResult(response.data.data);

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Resume analysis failed. Please try again."
    );

  } finally {
    setLoading(false);
  }
}; 

  // Reset upload
  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <div className="app-container">

      {/* Navbar */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={21} />
          </div>

          <span>Resume<span className="brand-highlight">AI</span></span>
        </div>

        <div className="nav-right">
          <span className="nav-status">
            <span className="status-dot"></span>
            AI Resume Analyzer
          </span>
        </div>
      </nav>

      {/* Main content */}
      <main className="main-content">

        {/* Hero section */}
        <section className="hero-section">

          <div className="hero-badge">
            <Sparkles size={14} />
            Smart Resume Intelligence
          </div>

          <h1>
            Your next opportunity
            <br />
            starts with a <span>better resume.</span>
          </h1>

          <p className="hero-description">
            Upload your resume and let AI help you understand
            your professional profile and prepare for your
            next career opportunity.
          </p>

        </section>

        {/* Upload card */}
        <section className="upload-card">

        <div className="job-description-section">

  <label htmlFor="jobDescription">
    Target Job Description
  </label>

  <p>
    Paste the job requirements you want to compare
    against your resume.
  </p>

  <textarea
    id="jobDescription"
    placeholder="Example: We are looking for a Full Stack Developer Intern with knowledge of React, Node.js, Express.js, PostgreSQL, REST APIs and Git..."
    value={jobDescription}
    onChange={(e) => setJobDescription(e.target.value)}
    rows={7}
    maxLength={12000}
  />

  <div className="character-count">
    {jobDescription.length}/12000 characters
  </div>

</div>


          {/* Upload area */}
          <div
            className={`drop-zone ${dragActive ? "drag-active" : ""} ${
              file ? "file-selected" : ""
            }`}

            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}

          >

            {!file ? (
              <>
                <div className="upload-icon">
                  <UploadCloud size={34} />
                </div>

                <h3>Drag and drop your resume here</h3>

                <p>or choose a file from your device</p>

                <button
                  className="browse-button"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Browse Files
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  hidden
                />

                <span className="file-requirements">
                  PDF format · Maximum file size 5 MB
                </span>
              </>
            ) : (
              <div className="selected-file">

                <div className="file-icon">
                  <FileCheck2 size={30} />
                </div>

                <div className="file-information">
                  <h3>{file.name}</h3>
                  <p>{formatFileSize(file.size)} · PDF document</p>
                  <span className="file-success">
                    <CheckCircle2 size={14} />
                    Ready to upload
                  </span>
                </div>

                <button
                  className="remove-file"
                  onClick={handleReset}
                  aria-label="Remove selected file"
                >
                  <X size={19} />
                </button>

              </div>
            )}

          </div>

          {/* Error message */}
          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {/* Upload button */}
          <button
            className="analyze-button"
            onClick={handleUpload}
            disabled={
              loading ||
              !file ||
              jobDescription.trim().length < 50 ||
              !!result
            }
          >
            {loading ? (
              <> 
                <LoaderCircle className="spin" size={19} />
                Processing Resume...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze My Resume
                <ArrowRight size={18} />
              </>
            )}
          </button>

          {/* Result */}
          {result && (
            <div className="result-section">

              <div className="result-heading">
                <div className="success-icon">
                  <CheckCircle2 size={23} />
                </div>

                <div>
                  <h3>Resume processed successfully!</h3>
                  <p>Your PDF text has been extracted.</p>
                </div>
              </div>

              <div className="result-stats">

                <div className="stat-card">
                  <span>PDF Pages</span>
                  <strong>{result.pages}</strong>
                </div>

                <div className="stat-card">
                  <span>Characters Extracted</span>
                  <strong>
                    {result.extractedText.length.toLocaleString()}
                  </strong>
                </div>

              </div>

              <h3 className="preview-title">Extracted Text Preview</h3>

              
{/* AI Analysis Results */}

{result.analysis && (
  <div className="ai-results">

    <div className="analysis-header">
      <div>
        <span className="analysis-label">
          GEMINI AI ANALYSIS
        </span>
        <h2>Your Resume Analysis</h2>
      </div>

      <Sparkles size={25} color="#6862e7" />
    </div>

    {/* Match Score */}

    <div className="match-score-card">

      <div className="score-circle">
        <strong>{result.analysis.matchScore}%</strong>
        <span>Match</span>
      </div>

      <div className="score-description">
        <h3>Resume Match Score</h3>
        <p>{result.analysis.matchSummary}</p>
      </div>

    </div>

    {/* Matched Skills */}

    <div className="analysis-grid">

      <div className="analysis-card">
        <h3>Matched Skills</h3>

        <div className="skill-list">
          {result.analysis.matchedSkills.map((skill, index) => (
            <span className="skill matched" key={index}>
              <CheckCircle2 size={13} />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Missing Skills */}

      <div className="analysis-card">
        <h3>Missing Skills / Gaps</h3>

        <div className="skill-list">
          {result.analysis.missingSkills.map((skill, index) => (
            <span className="skill missing" key={index}>
              <X size={13} />
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>

    {/* Strengths */}

    <div className="analysis-card">
      <h3>Resume Strengths</h3>

      {result.analysis.strengths.map((item, index) => (
        <p className="analysis-point" key={index}>
          <CheckCircle2 size={16} />
          {item}
        </p>
      ))}
    </div>

    {/* Weaknesses */}

    <div className="analysis-card">
      <h3>Areas to Improve</h3>

      {result.analysis.weaknesses.map((item, index) => (
        <p className="analysis-point" key={index}>
          <AlertCircle size={16} />
          {item}
        </p>
      ))}
    </div>

    {/* Suggestions */}

    <div className="analysis-card">
      <h3>AI Recommendations</h3>

      {result.analysis.suggestions.map((item, index) => (
        <p className="analysis-point" key={index}>
          <Sparkles size={16} />
          {item}
        </p>
      ))}
    </div>

    {/* Keywords */}

    <div className="analysis-card">
      <h3>Relevant Job Keywords</h3>

      <div className="skill-list">
        {result.analysis.keywordsToHighlight.map((word, index) => (
          <span className="skill keyword" key={index}>
            {word}
          </span>
        ))}
      </div>
    </div>

    {/* Professional Summary */}

    <div className="analysis-card summary-card">
      <h3>Suggested Professional Summary</h3>
      <p>{result.analysis.professionalSummary}</p>
    </div>

  </div>
)}

              <pre className="extracted-text">
                {result.extractedText}
              </pre>

              <button
                className="reset-button"
                onClick={handleReset}
              >
                <RotateCcw size={16} />
                Upload Another Resume
              </button>

            </div>
          )}

          {!result && (
            <div className="privacy-note">
              <ShieldCheck size={17} />
              Your resume is processed by our backend.
              Avoid uploading sensitive personal documents during testing.
            </div>
          )}

        </section>

        {/* Feature highlights */}
        <section className="features-section">

          <div className="feature-item">
            <div className="feature-icon">
              <Zap size={20} />
            </div>

            <div>
              <h4>Fast Processing</h4>
              <p>Quick PDF text extraction</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h4>Secure Handling</h4>
              <p>Controlled file processing</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <h4>AI Insights</h4>
              <p>Intelligent resume analysis coming next</p>
            </div>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ResumeAI. Built for smarter career decisions.</p>
      </footer>

    </div>
  );
}

export default ResumeUpload;
