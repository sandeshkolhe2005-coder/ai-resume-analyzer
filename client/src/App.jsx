
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    axios
      .get("http://localhost:5000/")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Resume Analyzer</h1>

      <h2>Backend Connection Status</h2>

      <p>{message}</p>
    </div>
  );
}

export default App;
