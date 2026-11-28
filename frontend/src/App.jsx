import React, { useEffect, useState } from "react";
import {
  Home,
  FlaskConical,
  Activity,
  Search,
  Dna,
  History,
  FileText,
  Moon,
  Sun,
  User,
  Sparkles,
  ChevronRight,
  Download,
  CheckCircle2,
  XCircle,
  Beaker,
  Database,
  Brain,
  Menu,
  X,
} from "lucide-react";

import "./index.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [smiles, setSmiles] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  const menuItems = [
    { name: "Home", icon: Home },
    { name: "Molecule Analysis", icon: FlaskConical },
    { name: "Prediction", icon: Activity },
    { name: "Similarity Search", icon: Search },
    { name: "De Novo Design", icon: Dna },
    { name: "History", icon: History },
    { name: "Reports", icon: FileText },
  ];

  const analyzeMolecule = async () => {
    if (!smiles.trim()) {
      alert("Please enter a molecule name, molecular formula, or SMILES string");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          smiles: smiles.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        alert(data.error || "Unable to analyze molecule");
        return;
      }

      setResult(data);

      setHistory((prev) => [
        {
          name: data.name || "Recognized Molecule",
          smiles: data.smiles,
          date: new Date().toLocaleString(),
        },
        ...prev,
      ]);
    } catch (error) {
      console.error(error);
      alert(
        "Backend connection failed. Make sure FastAPI is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };

  const goToAnalysis = () => {
    setActivePage("Molecule Analysis");
  };

  return (
    <div className="app dark">

      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu-button"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        {mobileMenu ? <X /> : <Menu />}
      </button>

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "show-mobile" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Dna size={25} />
          </div>

          <div>
            <h2>NeoDrug <span>AI</span></h2>
            <small>Drug Discovery Platform</small>
          </div>
        </div>

        <div className="nav-section">
          <p className="nav-title">WORKSPACE</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">

          <div className="future-box">
            <Sparkles size={18} />
            <div>
              <strong>AI Drug Discovery</strong>
              <p>Faster molecular insights</p>
            </div>
          </div>

          <div className="sidebar-footer">
            <span>NeoDrug AI</span>
            <span>v1.0</span>
          </div>

        </div>
      </aside>

      {/* MAIN */}
      <main className="main">

        {/* TOP BAR */}
        <header className="topbar">

          <div className="breadcrumb">
            <span>NeoDrug AI</span>
            <ChevronRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="top-actions">

            <button
              className="icon-button theme-toggle"
              onClick={() => setDarkMode((previous) => !previous)}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className="profile-button">
              <User size={17} />
            </button>

          </div>
        </header>

        {/* PAGE CONTENT */}

        {activePage === "Home" && (
          <HomePage
            smiles={smiles}
            setSmiles={setSmiles}
            analyzeMolecule={analyzeMolecule}
            loading={loading}
            goToAnalysis={goToAnalysis}
          />
        )}

        {activePage === "Molecule Analysis" && (
          <AnalysisPage
            smiles={smiles}
            setSmiles={setSmiles}
            analyzeMolecule={analyzeMolecule}
            loading={loading}
            result={result}
          />
        )}

        {activePage === "Prediction" && (
          <PredictionPage
            smiles={smiles}
            setSmiles={setSmiles}
            analyzeMolecule={analyzeMolecule}
            loading={loading}
            result={result}
          />
        )}

        {activePage === "Similarity Search" && (
          <SimilarityPage
            smiles={smiles}
            setSmiles={setSmiles}
            analyzeMolecule={analyzeMolecule}
            loading={loading}
            result={result}
          />
        )}

        {activePage === "De Novo Design" && (
          <DeNovoPage />
        )}

        {activePage === "History" && (
          <HistoryPage history={history} />
        )}

        {activePage === "Reports" && (
          <ReportsPage history={history} />
        )}

      </main>
    </div>
  );
}


/* =========================================================
   HOME PAGE
========================================================= */

function HomePage({
  smiles,
  setSmiles,
  analyzeMolecule,
  loading,
  goToAnalysis,
}) {
  return (
    <section className="page">

      <div className="hero">

        <div className="hero-content">

          <div className="status-pill">
            <span className="pulse"></span>
            AI-POWERED DRUG DISCOVERY
          </div>

          <h1>
            Discover Better
            <br />
            <span>Molecules with AI</span>
          </h1>

          <p className="hero-description">
            Analyze molecular properties, predict aqueous solubility,
            check drug-likeness and discover similar compounds —
            all in one intelligent platform.
          </p>

          <div className="search-box">

            <input
              value={smiles}
              onChange={(e) => setSmiles(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") analyzeMolecule();
              }}
              placeholder="Enter molecule name, molecular formula, or SMILES"
            />

            <button onClick={analyzeMolecule} disabled={loading}>
              <Search size={18} />
              {loading ? "Analyzing..." : "Analyze"}
            </button>

          </div>

          <div className="examples">

            <span>Try examples:</span>

            <button onClick={() => setSmiles("CCO")}>
              CCO
            </button>

            <button onClick={() => setSmiles("c1ccccc1")}>
              c1ccccc1
            </button>

            <button onClick={() => setSmiles("CC(=O)O")}>
              CC(=O)O
            </button>

            <button onClick={() => setSmiles("CCN")}>
              CCN
            </button>

          </div>

        </div>

        <div className="hero-molecule">

          <div className="molecule-glow"></div>

          <div className="molecule-ring ring-one"></div>
          <div className="molecule-ring ring-two"></div>

          <div className="atom atom-one"></div>
          <div className="atom atom-two"></div>
          <div className="atom atom-three"></div>
          <div className="atom atom-four"></div>
          <div className="atom atom-five"></div>

          <div className="bond bond-one"></div>
          <div className="bond bond-two"></div>
          <div className="bond bond-three"></div>
          <div className="bond bond-four"></div>

          <Dna className="hero-dna" size={190} />

        </div>

      </div>


      {/* FEATURE CARDS */}

      <div className="section-heading">
        <div>
          <span>CORE CAPABILITIES</span>
          <h2>Everything you need for molecular analysis</h2>
        </div>
      </div>

      <div className="feature-grid">

        <FeatureCard
          icon={<FlaskConical />}
          title="Molecule Analysis"
          description="Calculate molecular properties using RDKit."
          color="purple"
          onClick={goToAnalysis}
        />

        <FeatureCard
          icon={<Activity />}
          title="Property Prediction"
          description="Predict aqueous solubility using ML."
          color="green"
          onClick={goToAnalysis}
        />

        <FeatureCard
          icon={<Search />}
          title="Similarity Search"
          description="Find structurally similar molecules."
          color="blue"
          onClick={goToAnalysis}
        />

        <FeatureCard
          icon={<Dna />}
          title="De Novo Design"
          description="Future module for AI-generated molecules."
          color="pink"
        />

      </div>


      {/* STATS */}

      <div className="stats-grid">

        <StatCard
          icon={<Database />}
          number="2,800+"
          label="ESOL Compounds"
        />

        <StatCard
          icon={<Brain />}
          number="5"
          label="ML Features"
        />

        <StatCard
          icon={<Beaker />}
          number="RDKit"
          label="Molecular Engine"
        />

        <StatCard
          icon={<Sparkles />}
          number="AI"
          label="Drug Discovery"
        />

      </div>

    </section>
  );
}


/* =========================================================
   ANALYSIS PAGE
========================================================= */

function AnalysisPage({
  smiles,
  setSmiles,
  analyzeMolecule,
  loading,
  result,
}) {
  return (
    <section className="page">

      <PageHeader
        eyebrow="MOLECULE ANALYSIS"
        title="Analyze your molecule"
        description="Enter a molecule name, molecular formula, or SMILES string to calculate molecular properties and drug-likeness."
      />

      <SearchPanel
        smiles={smiles}
        setSmiles={setSmiles}
        analyzeMolecule={analyzeMolecule}
        loading={loading}
        buttonText="Analyze"
      />

      {result ? (
        <MoleculeResult result={result} />
      ) : (
        <EmptyState
          icon={<FlaskConical size={35} />}
          title="No molecule analyzed yet"
          description="Enter a molecule name, molecular formula, or SMILES string above to start molecular analysis."
        />
      )}

    </section>
  );
}


/* =========================================================
   PREDICTION PAGE
========================================================= */

function PredictionPage({
  smiles,
  setSmiles,
  analyzeMolecule,
  loading,
  result,
}) {
  const hasPrediction =
    typeof result?.predicted_solubility === "number" &&
    Number.isFinite(result.predicted_solubility);

  return (
    <section className="page">

      <PageHeader
        eyebrow="AI PREDICTION"
        title="Molecular Property Prediction"
        description="Use your trained ML model to predict aqueous solubility."
      />

      <SearchPanel
        smiles={smiles}
        setSmiles={setSmiles}
        analyzeMolecule={analyzeMolecule}
        loading={loading}
        buttonText="Predict"
      />

      {result ? (
        <div className="prediction-layout">

          <div className="prediction-card big">

            <div className="card-top">
              <div>
                <span className="small-label">PREDICTED SOLUBILITY</span>

                <h2>
                  {hasPrediction ? result.predicted_solubility.toFixed(2) : "Prediction unavailable"}
                  {hasPrediction && <small> log mol/L</small>}
                </h2>
              </div>

              <div className="prediction-icon">
                <Activity />
              </div>
            </div>

            <div className="progress-bar">
              <div style={{ width: "68%" }}></div>
            </div>

            <p className="muted">
              {hasPrediction
                ? "Prediction generated using the trained ESOL solubility model."
                : result.prediction_error === "Not present in training dataset"
                  ? "Not present in training dataset."
                  : "The trained ESOL model could not be loaded. Please check the model file and configuration."}
            </p>

          </div>

          <div className="prediction-card">

            <span className="small-label">MOLECULE</span>

            <h3>{result.name || "Recognized Molecule"}</h3>

            <code>{result.smiles}</code>

            <div className="mini-stats">

              <MiniStat
                label="Molecular Weight"
                value={result.molecular_weight}
              />

              <MiniStat
                label="LogP"
                value={result.logP}
              />

              <MiniStat
                label="HBD"
                value={result.hydrogen_bond_donors}
              />

              <MiniStat
                label="HBA"
                value={result.hydrogen_bond_acceptors}
              />

            </div>

          </div>

        </div>
      ) : (
        <EmptyState
          icon={<Brain size={35} />}
          title="Ready for prediction"
          description="Enter a molecule and run the prediction model."
        />
      )}

    </section>
  );
}


/* =========================================================
   SIMILARITY PAGE
========================================================= */

function SimilarityPage({
  smiles,
  setSmiles,
  analyzeMolecule,
  loading,
  result,
}) {
  return (
    <section className="page">

      <PageHeader
        eyebrow="SIMILARITY SEARCH"
        title="Find similar molecules"
        description="Search the ESOL dataset using molecular fingerprints and Tanimoto similarity."
      />

      <SearchPanel
        smiles={smiles}
        setSmiles={setSmiles}
        analyzeMolecule={analyzeMolecule}
        loading={loading}
        buttonText="Search"
      />

      {result ? (

        <div className="similarity-container">

          <div className="query-card">

            <div className="molecule-thumbnail">

              {result.molecule_image && (
                <img
                  src={`data:image/png;base64,${result.molecule_image}`}
                  alt="Molecule"
                />
              )}

            </div>

            <div>

              <span className="small-label">
                QUERY MOLECULE
              </span>

              <h2>
                {result.name || "Recognized Molecule"}
              </h2>

              <code>{result.smiles}</code>

            </div>

          </div>


          <div className="section-heading compact">

            <div>
              <span>RESULTS</span>
              <h2>Top Similar Molecules</h2>
            </div>

          </div>


          <div className="similar-list">

            {result.similar_molecules?.map((item, index) => (

              <div className="similar-item" key={index}>

                <div className="similar-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="similar-molecule-image">

                  {item.structure_image ? (
                    <img
                      src={`data:image/png;base64,${item.structure_image}`}
                      alt={`${item.name || "Molecule"} structure`}
                    />
                  ) : (
                    <span className="no-image">-</span>
                  )}

                </div>

                <div className="similar-info">

                  <h3>
                    {item.name || "Recognized Molecule"}
                  </h3>

                  <code>{item.smiles}</code>

                </div>

                <div className="similar-score">

                  <strong>
                    {(item.similarity * 100).toFixed(2)}%
                  </strong>

                  <span>Similarity</span>

                </div>

              </div>

            ))}

          </div>

        </div>

      ) : (

        <EmptyState
          icon={<Search size={35} />}
          title="Search molecular database"
          description="Enter a molecule name, molecular formula, or SMILES string to find structurally similar compounds."
        />

      )}

    </section>
  );
}


/* =========================================================
   DE NOVO PAGE
========================================================= */

function DeNovoPage() {
  return (
    <section className="page">

      <PageHeader
        eyebrow="NEXT GENERATION"
        title="De Novo Molecule Design"
        description="AI-powered generation and optimization of new molecular candidates."
      />

      <div className="coming-soon">

        <div className="coming-icon">
          <Dna size={50} />
        </div>

        <span className="status-pill">
          <span className="pulse"></span>
          CAPSTONE-2 MODULE
        </span>

        <h2>Generate New Molecules</h2>

        <p>
          This module is planned for the next stage of NeoDrug AI.
          It will support AI-based molecule generation, optimization,
          docking and ADMET analysis.
        </p>

        <div className="future-tabs">

          <span className="active">Generate Molecule</span>
          <span>Optimization</span>
          <span>Docking</span>
          <span>ADMET</span>

        </div>

        <button className="primary-button disabled-button">
          <Sparkles size={17} />
          Coming Soon
        </button>

      </div>

    </section>
  );
}


/* =========================================================
   HISTORY
========================================================= */

function HistoryPage({ history }) {
  return (
    <section className="page">

      <PageHeader
        eyebrow="ANALYSIS HISTORY"
        title="Previous analyses"
        description="View molecules analyzed during this session."
      />

      {history.length === 0 ? (

        <EmptyState
          icon={<History size={35} />}
          title="No analysis history"
          description="Your analyzed molecules will appear here."
        />

      ) : (

        <div className="table-card">

          <table>

            <thead>

              <tr>
                <th>Date & Time</th>
                <th>Molecule</th>
                <th>SMILES</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {history.map((item, index) => (

                <tr key={index}>

                  <td>{item.date}</td>

                  <td>
                    <strong>{item.name}</strong>
                  </td>

                  <td>
                    <code>{item.smiles}</code>
                  </td>

                  <td>
                    <button className="view-button">
                      View
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
}


/* =========================================================
   REPORTS
========================================================= */

function ReportsPage({ history }) {
  return (
    <section className="page">

      <PageHeader
        eyebrow="REPORTS"
        title="Analysis Reports"
        description="Review and export your molecular analysis results."
      />

      <div className="report-grid">

        {history.length === 0 ? (

          <EmptyState
            icon={<FileText size={35} />}
            title="No reports available"
            description="Analyze a molecule first to create a report."
          />

        ) : (

          history.map((item, index) => (

            <div className="report-card" key={index}>

              <div className="report-icon">
                <FileText />
              </div>

              <div className="report-info">

                <h3>{item.name}</h3>

                <code>{item.smiles}</code>

                <p>{item.date}</p>

              </div>

              <button className="download-button">
                <Download size={16} />
                PDF
              </button>

            </div>

          ))

        )}

      </div>

    </section>
  );
}


/* =========================================================
   MOLECULE RESULT
========================================================= */

function MoleculeResult({ result }) {
  return (
    <div className="result-container">

      <div className="result-header">

        <div>

          <span className="small-label">
            MOLECULE ANALYSIS RESULT
          </span>

          <h2>
            {result.name || "Recognized Molecule"}
          </h2>

          <code>{result.smiles}</code>

        </div>

        <div className="drug-badge">
          {result.drug_likeness}
        </div>

      </div>


      <div className="molecule-main-grid">

        {/* MOLECULE IMAGE */}

        <div className="glass-card molecule-card">

          <div className="card-title">
            <FlaskConical size={17} />
            Molecular Structure
          </div>

          <div className="molecule-image-container">

            {result.molecule_image ? (

              <img
                src={`data:image/png;base64,${result.molecule_image}`}
                alt={result.name || "Molecule"}
              />

            ) : (

              <div className="no-image">
                Molecule image unavailable
              </div>

            )}

          </div>

        </div>


        {/* BASIC INFO */}

        <div className="glass-card">

          <div className="card-title">
            <Database size={17} />
            Basic Information
          </div>

          <InfoRow
            label="Name"
            value={result.name || "Unknown"}
          />

          <InfoRow
            label="SMILES"
            value={result.smiles}
          />

          <InfoRow
            label="Molecular Weight"
            value={`${result.molecular_weight} g/mol`}
          />

          <InfoRow
            label="LogP"
            value={result.logP}
          />

        </div>

      </div>


      {/* PROPERTIES */}

      <div className="properties-card">

        <div className="card-title">
          <Activity size={17} />
          Molecular Properties
        </div>

        <div className="properties-grid">

          <Property
            label="Molecular Weight"
            value={result.molecular_weight}
            unit="g/mol"
          />

          <Property
            label="LogP"
            value={result.logP}
          />

          <Property
            label="H-Bond Donors"
            value={result.hydrogen_bond_donors}
          />

          <Property
            label="H-Bond Acceptors"
            value={result.hydrogen_bond_acceptors}
          />

          <Property
            label="Rotatable Bonds"
            value={result.rotatable_bonds}
          />

        </div>

      </div>


      {/* BOTTOM CARDS */}

      <div className="bottom-result-grid">

        {/* DRUG LIKENESS */}

        <div className="glass-card">

          <div className="card-title">
            <Sparkles size={17} />
            Drug-likeness
          </div>

          <div className="large-status">

            {result.drug_likeness === "High" ? (
              <CheckCircle2 />
            ) : (
              <XCircle />
            )}

            <strong>
              {result.drug_likeness}
            </strong>

          </div>

          <div className="check-row">

            <span>Lipinski Rule</span>

            <strong
              className={
                result.lipinski_rule === "PASS"
                  ? "pass"
                  : "fail"
              }
            >
              {result.lipinski_rule}
            </strong>

          </div>

        </div>


        {/* SOLUBILITY */}

        <div className="glass-card">

          <div className="card-title">
            <Activity size={17} />
            Predicted Solubility
          </div>

          <div className="solubility">

            <strong>
              {typeof result.predicted_solubility === "number"
                ? result.predicted_solubility.toFixed(2)
                : "Prediction unavailable"}
            </strong>

            {typeof result.predicted_solubility === "number" && (
              <span>log mol/L</span>
            )}

          </div>

          <p className="muted">
            {typeof result.predicted_solubility === "number"
              ? "Prediction generated using the trained ESOL solubility model."
              : result.prediction_error === "Not present in training dataset"
                ? "Not present in training dataset."
                : "The trained ESOL model could not be loaded. Please check the model file and configuration."}
          </p>

        </div>


        {/* SIMILAR MOLECULES */}

        <div className="glass-card">

          <div className="card-title">

            <Search size={17} />

            Similar Molecules

          </div>

          {result.similar_molecules?.slice(0, 3).map(
            (item, index) => (

              <div className="mini-similar" key={index}>

                <div className="mini-dot">
                  {index + 1}
                </div>

                <div>

                  {item.structure_image && (
                    <img
                      className="mini-similar-image"
                      src={`data:image/png;base64,${item.structure_image}`}
                      alt={`${item.name || "Molecule"} structure`}
                    />
                  )}

                  <strong>
                    {item.name || "Recognized Molecule"}
                  </strong>

                  <code>{item.smiles}</code>

                </div>

                <span>
                  {(item.similarity * 100).toFixed(1)}%
                </span>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   COMPONENTS
========================================================= */

function FeatureCard({
  icon,
  title,
  description,
  color,
  onClick,
}) {
  return (
    <button
      className={`feature-card ${color}`}
      onClick={onClick}
    >

      <div className="feature-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <ChevronRight className="feature-arrow" size={18} />

    </button>
  );
}


function StatCard({ icon, number, label }) {
  return (
    <div className="stat-card">

      <div className="stat-icon">
        {icon}
      </div>

      <div>
        <strong>{number}</strong>
        <span>{label}</span>
      </div>

    </div>
  );
}


function PageHeader({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="page-header">

      <span>{eyebrow}</span>

      <h1>{title}</h1>

      <p>{description}</p>

    </div>
  );
}


function SearchPanel({
  smiles,
  setSmiles,
  analyzeMolecule,
  loading,
  buttonText,
}) {
  return (
    <div className="search-panel">

      <input
        value={smiles}
        onChange={(e) => setSmiles(e.target.value)}
        placeholder="Enter molecule name, molecular formula, or SMILES"
        onKeyDown={(e) => {
          if (e.key === "Enter") analyzeMolecule();
        }}
      />

      <button
        onClick={analyzeMolecule}
        disabled={loading}
      >
        <Search size={17} />
        {loading ? "Processing..." : buttonText}
      </button>

    </div>
  );
}


function InfoRow({ label, value }) {
  return (
    <div className="info-row">

      <span>{label}</span>

      <strong>{value}</strong>

    </div>
  );
}


function Property({ label, value, unit }) {
  return (
    <div className="property">

      <span>{label}</span>

      <strong>
        {value}
        {unit && <small> {unit}</small>}
      </strong>

    </div>
  );
}


function MiniStat({ label, value }) {
  return (
    <div className="mini-stat">

      <span>{label}</span>

      <strong>{value}</strong>

    </div>
  );
}


function EmptyState({
  icon,
  title,
  description,
}) {
  return (
    <div className="empty-state">

      <div className="empty-icon">
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

    </div>
  );
}


export default App;