import pandas as pd
from rdkit import Chem
from rdkit.Chem import Draw

# Load dataset
data = pd.read_csv("dataset/esol.csv")

# First molecule
smiles = data["smiles"][0]

mol = Chem.MolFromSmiles(smiles)

# Save image
Draw.MolToFile(mol, "images/molecule1.png")

print("Molecule image saved successfully!")