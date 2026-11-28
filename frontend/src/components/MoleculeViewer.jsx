import React from "react";

function MoleculeViewer({ data }) {
  return (
    <div className="card">

      <h2>🧬 Molecule Structure</h2>

      {!data ? (
        <p>Analyze a molecule to visualize its structure.</p>
      ) : (
        <div style={{ textAlign: "center" }}>

          <img
            src={`data:image/png;base64,${data.molecule_image}`}
            alt="Molecule"
            style={{
              width: "300px",
              maxWidth: "100%",
              borderRadius: "10px",
              background: "#fff",
              padding: "10px",
            }}
          />

          <h3>Name</h3>

          <p>{data.name}</p>

          <h3 style={{ marginTop: "15px" }}>SMILES</h3>

          <p
            style={{
              wordBreak: "break-word",
              color: "#4ade80",
              fontWeight: "bold",
            }}
          >
            {data.smiles}
          </p>

        </div>
      )}

    </div>
  );
}

export default MoleculeViewer;