import pandas as pd
from rdkit import Chem
from rdkit.Chem import Draw

# Load dataset
data = pd.read_csv("dataset/esol.csv")

# First molecule
smiles = data["smiles"].iloc[0]

print("SMILES:", smiles)

mol = Chem.MolFromSmiles(smiles)

if mol is None:
    print("Invalid SMILES!")
else:
    Draw.MolToFile(mol, "images/molecule1.png")
    print("Molecule image saved successfully!")
