import React from "react";

function History({ history }) {

  return (
    <div className="card">

      <h2>📜 Analysis History</h2>

      {history.length === 0 ? (
        <p>No molecules analyzed yet.</p>
      ) : (

        <table className="history-table">

          <thead>

            <tr>
              <th>SMILES</th>
              <th>Weight</th>
              <th>LogP</th>
              <th>Drug Likeness</th>
            </tr>

          </thead>

          <tbody>

            {history.map((item, index) => (

              <tr key={index}>

                <td>{item.smiles}</td>

                <td>{item.molecular_weight}</td>

                <td>{item.logP}</td>

                <td>{item.drug_likeness}</td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );

}

export default History;