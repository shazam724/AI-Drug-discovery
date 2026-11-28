import React from "react";

function AIAnalysis({ data }) {
  if (!data) {
    return (
      <div className="card">
        <h2>🤖 AI Analysis</h2>
        <p>Analyze a molecule to view AI prediction.</p>
      </div>
    );
  }

  return (
    <div className="card">

      <h2>🤖 AI Analysis</h2>

      <div className="property">
        <h3>Drug Likeness</h3>
        <p>{data.drug_likeness}</p>
      </div>

      <div className="property">
        <h3>Lipinski Rule</h3>
        <p>{data.lipinski_rule}</p>
      </div>

      <div className="property">
        <h3>Hydrogen Bond Donors</h3>
        <p>{data.hydrogen_bond_donors}</p>
      </div>

      <div className="property">
        <h3>Hydrogen Bond Acceptors</h3>
        <p>{data.hydrogen_bond_acceptors}</p>
      </div>

      <div className="property">
        <h3>Rotatable Bonds</h3>
        <p>{data.rotatable_bonds}</p>
      </div>

      {data.similar_molecules && data.similar_molecules.length > 0 && (
        <>
          <h3 style={{ marginTop: "20px" }}>🔬 Similar Molecules</h3>

          {data.similar_molecules.map((mol, index) => (
            <div
              key={index}
              style={{
                background: "#1f2937",
                padding: "10px",
                marginTop: "10px",
                borderRadius: "8px",
              }}
            >
              <p><strong>Name:</strong> {mol.name}</p>
              <p><strong>Similarity:</strong> {(mol.similarity * 100).toFixed(2)}%</p>
            </div>
          ))}
        </>
      )}

    </div>
  );
}

export default AIAnalysis;