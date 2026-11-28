import React from "react";

function SimilarMolecules({ data }) {

  if (!data || !data.similar_molecules) {

    return (

      <div className="card">

        <h2>🧬 Similar Molecules</h2>

        <p>No similar molecules found.</p>

      </div>

    );

  }

  return (

    <div className="card">

      <h2>🧬 Similar Molecules</h2>

      <table className="history-table">

        <thead>

          <tr>

            <th>Name</th>

            <th>SMILES</th>

            <th>Similarity</th>

          </tr>

        </thead>

        <tbody>

          {data.similar_molecules.map((item, index) => (

            <tr key={index}>

              <td>{item.name}</td>

              <td>{item.smiles}</td>

              <td>{(item.similarity * 100).toFixed(2)}%</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default SimilarMolecules;