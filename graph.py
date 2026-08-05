from rdkit import Chem

smiles = "CCO"

mol = Chem.MolFromSmiles(smiles)

print("Atoms")

for atom in mol.GetAtoms():
    print(atom.GetIdx(), atom.GetSymbol())

print()

print("Bonds")

for bond in mol.GetBonds():
    print(
        bond.GetBeginAtomIdx(),
        "->",
        bond.GetEndAtomIdx()
    )