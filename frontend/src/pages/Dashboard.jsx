import React, { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/footer";

import SmilesInput from "../components/SmilesInput";
import MoleculeViewer from "../components/MoleculeViewer";
import PropertyCard from "../components/PropertyCard";
import AIAnalysis from "../components/AIAnalysis";

import ReportButton from "../components/ReportButton";
import PropertyChart from "../components/PropertyChart";
import History from "../components/History";

function Dashboard() {

  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);

  const handleData = (result) => {

    setData(result);

    setHistory((previousHistory) => [
      result,
      ...previousHistory
    ]);

  };

  return (

    <>

      <Navbar />

      <div className="dashboard">

        <h1>🧬 NeoDrug AI</h1>

        <p>
          AI Powered Drug Discovery & Molecular Property Prediction
        </p>

        <SmilesInput setData={handleData} />

        <ReportButton data={data} />

        {/* Top Cards */}

        <div className="grid">

          <MoleculeViewer
            data={data}
          />

          <PropertyCard
            data={data}
          />

          <AIAnalysis
            data={data}
          />

        </div>

        <br />

        {/* Property Chart */}

        <div className="grid">

          <PropertyChart
            data={data}
          />

        </div>

        <br />

        {/* Analysis History */}

        <History
          history={history}
        />

      </div>

      <Footer />

    </>

  );

}

export default Dashboard;