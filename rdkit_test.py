from rdkit import Chem

# Create molecule from SMILES
mol = Chem.MolFromSmiles("CCO")

print(mol)