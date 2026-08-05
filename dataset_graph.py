import pandas as pd
from rdkit import Chem

data = pd.read_csv("dataset/esol.csv")

for i in range(5):

    smiles = data["smiles"][i]

    mol = Chem.MolFromSmiles(smiles)

    print("\nMolecule", i+1)

    print("SMILES:", smiles)

    print("Atoms")

    for atom in mol.GetAtoms():
        print(atom.GetIdx(), atom.GetSymbol())

    print("Bonds")

    for bond in mol.GetBonds():
        print(
            bond.GetBeginAtomIdx(),
            "->",
            bond.GetEndAtomIdx()
        )