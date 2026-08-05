import { useState } from "react";
import API from "../services/api";

export default function Prediction() {
  const [smiles, setSmiles] = useState("");
  const [result, setResult] = useState(null);

  const predict = async () => {
    try {
      const response = await API.post("/predict", null, {
        params: {
          smiles: smiles,
        },
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#0B0B0B",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>NeoDrug AI Prediction</h1>

      <input
        type="text"
        placeholder="Enter SMILES (Example: CCO)"
        value={smiles}
        onChange={(e) => setSmiles(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "5px",
        }}
      />

      <button
        onClick={predict}
        style={{
          marginLeft: "15px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Predict
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>Prediction Result</h2>

          <p><strong>Drug Score:</strong> {result["Drug Score"]}</p>

          <p><strong>Confidence:</strong> {result.Confidence}%</p>

          <h3>Molecular Properties</h3>

          <pre>{JSON.stringify(result.Properties, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}