import React from "react";
import { jsPDF } from "jspdf";

function ReportButton({ data }) {

  const downloadReport = () => {

    if (!data) {
      alert("Analyze a molecule first.");
      return;
    }

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("NeoDrug AI Analysis Report", 20, 20);

    doc.setFontSize(14);

    doc.text(`SMILES: ${data.smiles}`,20,40);

    doc.text(
      `Molecular Weight: ${data.molecular_weight}`,
      20,
      55
    );

    doc.text(
      `LogP: ${data.logP}`,
      20,
      70
    );

    doc.text(
      `Drug Likeness: ${data.drug_likeness}`,
      20,
      85
    );

    doc.text(
      `Lipinski Rule: ${data.lipinski_rule}`,
      20,
      100
    );

    doc.text(
      `Hydrogen Bond Donors: ${data.hydrogen_bond_donors}`,
      20,
      115
    );

    doc.text(
      `Hydrogen Bond Acceptors: ${data.hydrogen_bond_acceptors}`,
      20,
      130
    );

    doc.text(
      `Rotatable Bonds: ${data.rotatable_bonds}`,
      20,
      145
    );

    doc.save("NeoDrug_AI_Report.pdf");

  };

  return (

    <button
      className="download-btn"
      onClick={downloadReport}
    >
      📄 Download Report
    </button>

  );

}

export default ReportButton;