import React from "react";

function PropertyCard({ data }) {

    if (!data) {
        return (
            <div className="card">
                <h2>💊 Drug Properties</h2>
                <p>Analyze a molecule to see its properties.</p>
            </div>
        );
    }

    return (
        <div className="card">

            <h2>💊 Drug Properties</h2>

            <div className="property">
                <h3>Molecular Weight</h3>
                <p>{data.molecular_weight} g/mol</p>
            </div>

            <div className="property">
                <h3>LogP</h3>
                <p>{data.logP}</p>
            </div>

            <div className="property">
                <h3>Drug Likeness</h3>
                <p>{data.drug_likeness}</p>
            </div>

            <div className="property">
                <h3>Predicted Solubility</h3>
                <p>{data.predicted_solubility}</p>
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

            <div className="property">
                <h3>Lipinski Rule</h3>
                <p>{data.lipinski_rule}</p>
            </div>

        </div>
    );
}

export default PropertyCard;