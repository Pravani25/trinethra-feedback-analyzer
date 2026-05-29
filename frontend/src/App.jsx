import { useState } from "react";

function App() {

  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState("");


  const runAnalysis = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            transcript,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      setResult(JSON.stringify(data, null, 2));

    } catch (error) {

      console.log(error);

      setResult("Error connecting to backend");

    }
  };


  return (

    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >

      <h1
        style={{
          color: "#2563eb",
        }}
      >
        Trinethra Feedback Analyzer
      </h1>


      <textarea
        rows="10"
        cols="80"
        placeholder="Paste transcript here..."
        value={transcript}
        onChange={(e) =>
          setTranscript(e.target.value)
        }
        style={{
          padding: "15px",
          fontSize: "16px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          width: "100%",
          maxWidth: "800px",
        }}
      />

      <br />
      <br />


      <button
        onClick={runAnalysis}
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "12px 24px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Run Analysis
      </button>

      <br />
      <br />


      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "800px",
          whiteSpace: "pre-wrap",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
        }}
      >
        {result}
      </div>

    </div>

  );
}

export default App;