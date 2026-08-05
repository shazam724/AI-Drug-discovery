from rdkit import Chem
from rdkit.Chem import Descriptors

def calculate_properties(smiles):

    mol = Chem.MolFromSmiles(smiles)

    if mol is None:
        return None

    return {
        "Molecular Weight": round(Descriptors.MolWt(mol),2),
        "LogP": round(Descriptors.MolLogP(mol),2),
        "TPSA": round(Descriptors.TPSA(mol),2),
        "HBA": Descriptors.NumHAcceptors(mol),
        "HBD": Descriptors.NumHDonors(mol),
        "Rotatable Bonds": Descriptors.NumRotatableBonds(mol)
    }