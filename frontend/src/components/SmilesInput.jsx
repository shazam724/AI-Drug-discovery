import React, { useState } from "react";
import axios from "axios";

function SmilesInput({ setData }) {
  const [smiles, setSmiles] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeMolecule = async () => {
    if (!smiles.trim()) {
      alert("Please enter a SMILES string.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        {
          smiles: smiles,
        }
      );

      setData(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze molecule.");
    }

    setLoading(false);
  };

  return (
    <div className="input-section">

      <input
        type="text"
        placeholder="Enter SMILES (Example: CCO)"
        value={smiles}
        onChange={(e) => setSmiles(e.target.value)}
      />

      <button onClick={analyzeMolecule}>
        {loading ? "Analyzing..." : "Analyze Molecule"}
      </button>

    </div>
  );
}

export default SmilesInput;