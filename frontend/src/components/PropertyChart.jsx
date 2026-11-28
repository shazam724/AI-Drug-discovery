import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function PropertyChart({ data }) {

  if (!data) {
    return (
      <div className="card">
        <h2>📊 Molecular Properties Chart</h2>
        <p>Analyze a molecule to view the chart.</p>
      </div>
    );
  }

  const chartData = {
    labels: [
      "Mol Weight",
      "LogP",
      "H Donors",
      "H Acceptors",
      "Rotatable Bonds",
    ],
    datasets: [
      {
        label: "Property Values",
        data: [
          data.molecular_weight,
          data.logP,
          data.hydrogen_bond_donors,
          data.hydrogen_bond_acceptors,
          data.rotatable_bonds,
        ],
        backgroundColor: [
          "#3b82f6",
          "#22c55e",
          "#f97316",
          "#e11d48",
          "#8b5cf6",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },
      y: {
        ticks: {
          color: "white",
        },
      },
    },
  };

  return (
    <div className="card">

      <h2>📊 Molecular Properties</h2>

      <Bar
        data={chartData}
        options={options}
      />

    </div>
  );
}

export default PropertyChart;