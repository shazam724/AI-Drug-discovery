from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from rdkit import Chem
from rdkit.Chem import Descriptors, Draw, Lipinski

import base64
from io import BytesIO

app = FastAPI(title="NeoDrug AI API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SmilesRequest(BaseModel):
    smiles: str

@app.get("/")
def home():
    return {
        "message": "NeoDrug AI Backend is Running 🚀"
    }

@app.post("/predict")
def predict(request: SmilesRequest):

    print("Received:", request.smiles)

    mol = Chem.MolFromSmiles(request.smiles)

    if mol is None:
        return {"error": "Invalid SMILES"}

    molecular_weight = round(Descriptors.MolWt(mol), 2)
    logP = round(Descriptors.MolLogP(mol), 2)

    if molecular_weight <= 500 and logP <= 5:
        drug_likeness = "High"
    else:
        drug_likeness = "Low"

    hbd = Lipinski.NumHDonors(mol)
    hba = Lipinski.NumHAcceptors(mol)
    rotatable_bonds = Lipinski.NumRotatableBonds(mol)

    if (
        molecular_weight <= 500
        and logP <= 5
        and hbd <= 5
        and hba <= 10
    ):
        lipinski_rule = "PASS"
    else:
        lipinski_rule = "FAIL"

    img = Draw.MolToImage(mol, size=(400, 400))

    buffer = BytesIO()
    img.save(buffer, format="PNG")

    molecule_image = base64.b64encode(buffer.getvalue()).decode()

    return {
        "smiles": request.smiles,
        "molecular_weight": molecular_weight,
        "logP": logP,
        "drug_likeness": drug_likeness,
        "hydrogen_bond_donors": hbd,
        "hydrogen_bond_acceptors": hba,
        "rotatable_bonds": rotatable_bonds,
        "lipinski_rule": lipinski_rule,
        "molecule_image": molecule_image,
    }