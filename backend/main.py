from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from rdkit import Chem
from rdkit.Chem import Descriptors, Draw, Lipinski
from rdkit.Chem import rdMolDescriptors
from rdkit.Chem import rdDepictor

from similarity import find_similar
from molecule_names import MOLECULE_NAMES

import base64
from io import BytesIO
import joblib
import numpy as np
import pandas as pd
from datetime import datetime
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
ESOL_PATH = BASE_DIR.parent / "dataset" / "esol.csv"
esol_df = pd.read_csv(ESOL_PATH)

COMMON_MOLECULES = {
    "H2O": {"name": "Water", "smiles": "O"},
    "H20": {"name": "Water", "smiles": "O"},
    "NH3": {"name": "Ammonia", "smiles": "N"},
    "HCL": {"name": "Hydrogen chloride", "smiles": "[H]Cl"},
    "SO2": {"name": "Sulfur dioxide", "smiles": "O=S=O"},
    "CO2": {"name": "Carbon dioxide", "smiles": "O=C=O"},
    "CH4": {"name": "Methane", "smiles": "C"},
    "O2": {"name": "Oxygen", "smiles": "O=O"},
    "N2": {"name": "Nitrogen", "smiles": "N#N"},
    "H2": {"name": "Hydrogen", "smiles": "[H][H]"},
    "C2H5OH": {"name": "Ethanol", "smiles": "CCO"},
    "CH3OH": {"name": "Methanol", "smiles": "CO"},
    "CH3COOH": {"name": "Acetic Acid", "smiles": "CC(=O)O"},
    "CH3COCH3": {"name": "Acetone", "smiles": "CC(=O)C"},
    "C2H6": {"name": "Ethane", "smiles": "CC"},
    "C3H8": {"name": "Propane", "smiles": "CCC"},
    "C4H10": {"name": "Butane", "smiles": "CCCC"},
    "CH3CN": {"name": "Acetonitrile", "smiles": "CC#N"},
}

COMMON_NAME_ALIASES = {
    molecule["name"].lower(): molecule
    for molecule in COMMON_MOLECULES.values()
}


def canonicalize_smiles(smiles):

    mol = Chem.MolFromSmiles(smiles)

    if mol is None:

        return None

    return Chem.MolToSmiles(mol, canonical=True)


ESOL_CANONICAL_SMILES = {
    canonicalize_smiles(smiles)
    for smiles in esol_df["smiles"]
    if canonicalize_smiles(smiles)
}


def get_smiles_from_name(name, df=esol_df):

    common_molecule = COMMON_NAME_ALIASES.get(name.lower().strip())

    if common_molecule:

        return common_molecule["smiles"]

    match = df[
        df["Compound ID"].str.lower().str.strip()
        == name.lower().strip()
    ]

    if not match.empty:

        return match.iloc[0]["smiles"]

    return None


def get_name_from_smiles(smiles, df=esol_df):

    mol = Chem.MolFromSmiles(smiles)

    if mol is None:

        return None

    canonical_smiles = Chem.MolToSmiles(mol, canonical=True)

    for _, row in df.iterrows():

        row_mol = Chem.MolFromSmiles(row["smiles"])

        if row_mol is not None and Chem.MolToSmiles(
            row_mol,
            canonical=True
        ) == canonical_smiles:

            return row["Compound ID"]

    return None


def generate_molecular_structure(smiles, size=(400, 400)):

    if not smiles:

        return None

    mol = Chem.MolFromSmiles(smiles)

    if mol is None:

        return None

    mol = Chem.AddHs(mol)
    rdDepictor.Compute2DCoords(mol)

    return Draw.MolToImage(
        mol,
        size=size
    )


def encode_structure_image(smiles, size=(400, 400)):

    image = generate_molecular_structure(smiles, size=size)

    if image is None:

        return None

    buffer = BytesIO()
    image.save(buffer, format="PNG")

    return base64.b64encode(buffer.getvalue()).decode()


# ============================================================
# LOAD ML MODEL
# ============================================================

try:
    model = joblib.load(BASE_DIR / "models" / "drug_model.pkl")
    model_load_error = None
    print("Model loaded successfully")

except Exception as e:
    model = None
    model_load_error = str(e)
    print("Model loading failed:", e)


# ============================================================
# FASTAPI APP
# ============================================================

app = FastAPI(
    title="NeoDrug AI API",
    version="1.0"
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# REQUEST MODEL
# ============================================================

class SmilesRequest(BaseModel):
    smiles: str


# ============================================================
# HISTORY
# ============================================================

analysis_history = []


# ============================================================
# FORMULA → SMILES
# ============================================================

def formula_to_smiles(formula):

    molecule = COMMON_MOLECULES.get(formula.upper())

    return molecule["smiles"] if molecule else None


# ============================================================
# GET MOLECULE
# ============================================================

def get_molecule(input_value):

    input_value = input_value.strip()

    # Empty input
    if not input_value:

        return (
            None,
            None,
            "Input cannot be empty."
        )

    # --------------------------------------------------------
    # Recognize formulas before names or SMILES
    # --------------------------------------------------------

    converted_smiles = formula_to_smiles(input_value)

    if converted_smiles is not None:

        mol = Chem.MolFromSmiles(converted_smiles)

        if mol is not None:

            canonical_smiles = Chem.MolToSmiles(mol)

            return (
                mol,
                canonical_smiles,
                None
            )

    # --------------------------------------------------------
    # Try an ESOL compound name
    # --------------------------------------------------------

    named_smiles = get_smiles_from_name(input_value)

    if named_smiles:

        mol = Chem.MolFromSmiles(named_smiles)

        if mol is not None:

            canonical_smiles = Chem.MolToSmiles(mol)

            return (
                mol,
                canonical_smiles,
                None
            )

    # --------------------------------------------------------
    # Try SMILES
    # --------------------------------------------------------

    mol = Chem.MolFromSmiles(input_value)

    if mol is not None:

        canonical_smiles = Chem.MolToSmiles(mol)

        return (
            mol,
            canonical_smiles,
            None
        )

    # --------------------------------------------------------
    # Try chemical formula
    # --------------------------------------------------------

    converted_smiles = formula_to_smiles(input_value)

    if converted_smiles is not None:

        mol = Chem.MolFromSmiles(
            converted_smiles
        )

        if mol is not None:

            canonical_smiles = Chem.MolToSmiles(
                mol
            )

            return (
                mol,
                canonical_smiles,
                None
            )

    # --------------------------------------------------------
    # Invalid input
    # --------------------------------------------------------

    return (
        None,
        None,
        "Invalid or unsupported molecular input. "
        "Please enter a valid SMILES or supported chemical formula."
    )


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {
        "success": True,
        "message": "NeoDrug AI Backend Running Successfully"
    }


# ============================================================
# GET HISTORY
# ============================================================

@app.get("/history")
def get_history():

    return {
        "success": True,
        "history": analysis_history
    }


# ============================================================
# CLEAR HISTORY
# ============================================================

@app.delete("/history")
def clear_history():

    analysis_history.clear()

    return {
        "success": True,
        "message": "History cleared successfully"
    }


# ============================================================
# PREDICT
# ============================================================

@app.post("/predict")
def predict(request: SmilesRequest):

    # --------------------------------------------------------
    # User input
    # --------------------------------------------------------

    user_input = request.smiles.strip()
    input_key = user_input.upper()
    input_molecule = COMMON_MOLECULES.get(input_key)

    print(
        "Received molecular input:",
        user_input
    )

    # --------------------------------------------------------
    # Validate / convert
    # --------------------------------------------------------

    mol, canonical_smiles, error = get_molecule(
        user_input
    )

    if mol is None:

        print(
            "Invalid molecular input:",
            user_input
        )

        return {
            "success": False,
            "error": error
        }

    print(
        "Canonical SMILES:",
        canonical_smiles
    )

    molecule_name = (
        get_name_from_smiles(canonical_smiles)
        or MOLECULE_NAMES.get(canonical_smiles)
        or (input_molecule["name"] if input_molecule else None)
        or "Recognized Molecule"
    )

    # --------------------------------------------------------
    # MOLECULAR DESCRIPTORS
    # --------------------------------------------------------

    molecular_weight = round(
        Descriptors.MolWt(mol),
        2
    )

    logP = round(
        Descriptors.MolLogP(mol),
        2
    )

    hbd = Lipinski.NumHDonors(mol)

    hba = Lipinski.NumHAcceptors(mol)

    rotatable_bonds = Lipinski.NumRotatableBonds(
        mol
    )

    # --------------------------------------------------------
    # DRUG LIKENESS
    # --------------------------------------------------------

    drug_likeness = (
        "High"
        if (
            molecular_weight <= 500
            and logP <= 5
        )
        else "Low"
    )

    # --------------------------------------------------------
    # LIPINSKI RULE
    # --------------------------------------------------------

    lipinski_rule = (
        "PASS"
        if (
            molecular_weight <= 500
            and logP <= 5
            and hbd <= 5
            and hba <= 10
        )
        else "FAIL"
    )

    # --------------------------------------------------------
    # ML SOLUBILITY PREDICTION
    # --------------------------------------------------------

    features = np.array([
        [
            molecular_weight,
            rdMolDescriptors.CalcNumRings(mol),
            rotatable_bonds,
            rdMolDescriptors.CalcTPSA(mol)
        ]
    ])

    prediction_error = None

    if canonical_smiles not in ESOL_CANONICAL_SMILES:

        predicted_solubility = None
        prediction_error = "Not present in training dataset"

    elif model is not None:

        try:

            predicted_solubility = round(
                float(
                    model.predict(features)[0]
                ),
                3
            )

        except Exception as e:

            print(
                "Prediction error:",
                e
            )

            predicted_solubility = None
            prediction_error = "Prediction failed"

    else:

        predicted_solubility = None
        prediction_error = "Model could not be loaded"

    # --------------------------------------------------------
    # MOLECULE IMAGE
    # --------------------------------------------------------

    try:

        molecule_image = encode_structure_image(
            canonical_smiles
        )

    except Exception as e:

        print(
            "Image generation error:",
            e
        )

        molecule_image = None

    # --------------------------------------------------------
    # SIMILAR MOLECULES
    # --------------------------------------------------------

    try:

        similar = find_similar(
            canonical_smiles
        )

        similar_molecules = []

        for similar_molecule in similar:

            similar_molecule["structure_image"] = encode_structure_image(
                similar_molecule["smiles"],
                size=(260, 220)
            )

            similar_molecules.append(similar_molecule)

    except Exception as e:

        print(
            "Similarity error:",
            e
        )

        similar_molecules = []

    # --------------------------------------------------------
    # DATE / TIME
    # --------------------------------------------------------

    analyzed_at = datetime.now().strftime(
        "%Y-%m-%d %H:%M:%S"
    )

    # --------------------------------------------------------
    # RESULT
    # --------------------------------------------------------

    result = {

        "success": True,

        "input": user_input,

        "name": molecule_name,

        "smiles": canonical_smiles,

        "molecular_weight": molecular_weight,

        "logP": logP,

        "drug_likeness": drug_likeness,

        "predicted_solubility":
            predicted_solubility,

        "prediction_error":
            prediction_error,

        "in_esol_dataset":
            canonical_smiles in ESOL_CANONICAL_SMILES,

        "hydrogen_bond_donors": hbd,

        "hydrogen_bond_acceptors": hba,

        "rotatable_bonds":
            rotatable_bonds,

        "lipinski_rule":
            lipinski_rule,

        "molecule_image":
            molecule_image,

        "similar_molecules":
            similar_molecules,

        "analyzed_at":
            analyzed_at
    }
    

    # ========================================================
    # SAVE TO HISTORY
    # ========================================================

    analysis_history.insert(
        0,
        result
    )

    # Keep only latest 50
    if len(analysis_history) > 50:

        analysis_history.pop()

    print(
        "Analysis saved to history."
    )

    # ========================================================
    # RETURN RESULT
    # ========================================================

    return result