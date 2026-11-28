import React from "react";
import {
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer
} from "recharts";

function RadarChartCard({ data }) {

    if (!data) {
        return (
            <div className="card">
                <h2>📊 Molecular Profile</h2>
                <p>Analyze a molecule first.</p>
            </div>
        );
    }

    const chartData = [
        {
            property: "Mol Wt",
            value: data.molecular_weight
        },
        {
            property: "LogP",
            value: data.logP
        },
        {
            property: "HBD",
            value: data.hydrogen_bond_donors
        },
        {
            property: "HBA",
            value: data.hydrogen_bond_acceptors
        },
        {
            property: "Rot Bonds",
            value: data.rotatable_bonds
        }
    ];

    return (
        <div className="card">

            <h2>📊 Molecular Profile</h2>

            <ResponsiveContainer width="100%" height={300}>

                <RadarChart data={chartData}>

                    <PolarGrid />

                    <PolarAngleAxis dataKey="property" />

                    <PolarRadiusAxis />

                    <Radar
                        dataKey="value"
                        stroke="#00e5ff"
                        fill="#00e5ff"
                        fillOpacity={0.6}
                    />

                </RadarChart>

            </ResponsiveContainer>

        </div>
    );
}

export default RadarChartCard;