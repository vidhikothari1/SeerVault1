import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // ✅ Replace the URL below with your FastAPI Cloud Run URL
    fetch("https://fastapi-demo-629328695282.us-central1.run.app/")
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Error connecting to FastAPI"));
  }, []);

  return (
    <div style={{ textAlign: "center", fontFamily: "monospace", marginTop: "80px" }}>
      <h1>SeerVault Frontend</h1>
      <p>Backend says:</p>
      <h3>{message}</h3>
    </div>
  );
}

export default App;
