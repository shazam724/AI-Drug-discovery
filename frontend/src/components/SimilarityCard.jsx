import React from "react";

function SimilarityCard({ data }) {

    if (!data || !data.similar_molecules) {

        return (
            <div className="card">
                <h2>🔍 Similar Molecules</h2>
                <p>No molecules found.</p>
            </div>
        );

    }

    return (

        <div className="card">

            <h2>🔍 Similar Molecules</h2>

            {data.similar_molecules.map((item, index) => (

                <div key={index} className="property">

                    <p><b>Name:</b> {item.name}</p>

                    <p><b>SMILES:</b> {item.smiles}</p>

                    <p><b>Similarity:</b> {(item.similarity * 100).toFixed(2)}%</p>

                </div>

            ))}

        </div>

    );

}

export default SimilarityCard;