from pathlib import Path

import streamlit as st
import pandas as pd
import joblib

from rdkit import Chem
from rdkit.Chem import Draw
from rdkit.Chem import Descriptors
from rdkit.Chem import Lipinski
from rdkit.Chem import rdMolDescriptors

st.set_page_config(
    page_title="NeoDrug AI",
    page_icon="🧬",
    layout="wide",
    initial_sidebar_state="expanded"
)
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR.parent / "models" / "drug_model.pkl"
CSS_PATH = BASE_DIR / "style.css"

model = joblib.load(MODEL_PATH)
with open(CSS_PATH) as f:
    st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

# ---------------- Sidebar ----------------

st.sidebar.title("🧬 NeoDrug AI")

page = st.sidebar.radio(
    "Navigation",
    [
        "🏠 Dashboard",
        "🧪 Drug Prediction",
        "🔬 Molecular Analysis",
        "📊 Analytics",
        "📑 Reports",
        "ℹ About"
    ]
)

# ---------------- Dashboard ----------------

if page=="🏠 Dashboard":

    st.markdown("""
    <div class='glass'>

    <div class='title'>
    🧬 NeoDrug AI
    </div>

    <div class='subtitle'>
    AI-Powered Drug Discovery Platform
    </div>

    <br>

    <div class='description'>
    Accelerating pharmaceutical research using Artificial Intelligence,
    Machine Learning,
    RDKit,
    Molecular Informatics,
    and Graph Neural Networks.
    </div>

    </div>
    """,unsafe_allow_html=True)

    c1,c2,c3,c4=st.columns(4)

    with c1:
        st.markdown("""
        <div class='metric-card'>
        <h3>🧪 Molecules</h3>
        <h1>1128</h1>
        </div>
        """,unsafe_allow_html=True)

    with c2:
        st.markdown("""
        <div class='metric-card'>
        <h3>🤖 Accuracy</h3>
        <h1>82%</h1>
        </div>
        """,unsafe_allow_html=True)

    with c3:
        st.markdown("""
        <div class='metric-card'>
        <h3>💊 Drug Candidates</h3>
        <h1>250</h1>
        </div>
        """,unsafe_allow_html=True)

    with c4:
        st.markdown("""
        <div class='metric-card'>
        <h3>⚡ AI Models</h3>
        <h1>5</h1>
        </div>
        """,unsafe_allow_html=True)

elif page == "🧪 Drug Prediction":

    st.markdown("""
    <div class='glass'>

    <div class='title'>
    🧪 Drug Prediction
    </div>

    <div class='subtitle'>
    Predict solubility from a SMILES string using the trained model.
    </div>

    </div>
    """, unsafe_allow_html=True)

    smiles = st.text_input(
        "Enter SMILES",
        placeholder="Example: CCO"
    )

    if smiles:
        try:
            mol = Chem.MolFromSmiles(smiles)

            if mol is None:
                st.error("Invalid SMILES")
            else:
                st.success("Valid Molecule")

                image = Draw.MolToImage(
                    mol,
                    size=(500, 500)
                )

                st.image(image)

                features = pd.DataFrame([{
                    "Molecular Weight": round(Descriptors.MolWt(mol), 3),
                    "Number of Rings": rdMolDescriptors.CalcNumRings(mol),
                    "Number of Rotatable Bonds": Descriptors.NumRotatableBonds(mol),
                    "Polar Surface Area": round(Descriptors.TPSA(mol), 3)
                }])

                prediction = model.predict(features)[0]

                st.success(f"Predicted solubility: {prediction:.3f}")

                st.subheader("Computed Features")
                st.dataframe(features, use_container_width=True)

                st.subheader("Molecule Structure")
                st.image(Draw.MolToImage(mol, size=(300, 300)))
        except Exception as exc:
            st.error(f"Prediction failed: {exc}")
        