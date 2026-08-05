import pandas as pd
from rdkit import Chem
from rdkit.Chem import Descriptors

data = pd.read_csv("dataset/esol.csv")

smiles = data["smiles"][0]

mol = Chem.MolFromSmiles(smiles)

print("Molecular Weight :", Descriptors.MolWt(mol))
print("LogP             :", Descriptors.MolLogP(mol))
print("TPSA             :", Descriptors.TPSA(mol))
print("H-Bond Donors    :", Descriptors.NumHDonors(mol))
print("H-Bond Acceptors :", Descriptors.NumHAcceptors(mol))