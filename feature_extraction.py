import pandas as pd
from rdkit import Chem
from rdkit.Chem import Descriptors

# Load dataset
data = pd.read_csv("dataset/esol.csv")

mw = []
logp = []
tpsa = []
donors = []
acceptors = []

for smiles in data["smiles"]:

    mol = Chem.MolFromSmiles(smiles)

    mw.append(Descriptors.MolWt(mol))
    logp.append(Descriptors.MolLogP(mol))
    tpsa.append(Descriptors.TPSA(mol))
    donors.append(Descriptors.NumHDonors(mol))
    acceptors.append(Descriptors.NumHAcceptors(mol))

data["MolWt"] = mw
data["LogP"] = logp
data["TPSA"] = tpsa
data["HDonors"] = donors
data["HAcceptors"] = acceptors

data.to_csv("dataset/processed_esol.csv", index=False)

print("Features extracted successfully!")