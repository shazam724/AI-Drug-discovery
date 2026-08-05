import pandas as pd
from rdkit import Chem
from rdkit.Chem import AllChem
from rdkit import DataStructs

# Load the ESOL dataset
data = pd.read_csv("dataset/esol.csv")

# Get the first two SMILES strings
smiles1 = data["smiles"][0]
smiles2 = data["smiles"][1]

# Convert SMILES to RDKit molecule objects
mol1 = Chem.MolFromSmiles(smiles1)
mol2 = Chem.MolFromSmiles(smiles2)

# Create Morgan fingerprints
fp1 = AllChem.GetMorganFingerprintAsBitVect(mol1, radius=2, nBits=2048)
fp2 = AllChem.GetMorganFingerprintAsBitVect(mol2, radius=2, nBits=2048)

# Calculate Tanimoto Similarity
similarity = DataStructs.TanimotoSimilarity(fp1, fp2)

# Print results
print("========== Molecular Similarity Search ==========")
print("Molecule 1 (SMILES):", smiles1)
print("Molecule 2 (SMILES):", smiles2)
print("Similarity Score:", round(similarity, 3))

# Interpret the similarity score
if similarity == 1.0:
    print("Result: Both molecules are identical.")
elif similarity >= 0.8:
    print("Result: Molecules are highly similar.")
elif similarity >= 0.5:
    print("Result: Molecules are moderately similar.")
else:
    print("Result: Molecules are different.")