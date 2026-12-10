

import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setResult(null);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF resume");
      return;
    }

    const formData = new FormData();

    formData.append("resume", file);

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/resumes/upload",
        formData
      );

      setResult(response.data.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Resume upload failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>

      <h1>AI Resume Analyzer</h1>

      <p>Upload your resume to extract its information.</p>

      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
      />

      <br />
      <br />

      <button
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: "30px" }}>

          <h2>Resume Uploaded Successfully!</h2>

          <p><strong>File:</strong> {result.fileName}</p>

          <p><strong>Pages:</strong> {result.pages}</p>

          <h3>Extracted Resume Text</h3>

          <pre style={{
            whiteSpace: "pre-wrap",
            background: "#eee",
            color: "#222",
            padding: "15px",
            borderRadius: "8px"
          }}>
            {result.extractedText}
          </pre>

        </div>
      )}

    </div>
  );
}

export default ResumeUpload;
