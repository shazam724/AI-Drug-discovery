import pandas as pd
from rdkit import Chem
from rdkit.Chem import AllChem, DataStructs
from pathlib import Path


# ============================================================
# LOAD ESOL DATASET
# ============================================================

BASE_DIR = Path(__file__).resolve().parent
df = pd.read_csv(BASE_DIR.parent / "dataset" / "esol.csv")


def canonicalize_smiles(smiles):

    mol = Chem.MolFromSmiles(smiles)

    if mol is None:

        return None

    return Chem.MolToSmiles(mol, canonical=True)


# ============================================================
# CREATE MOLECULES
# ============================================================

df["mol"] = df["smiles"].apply(
    Chem.MolFromSmiles
)


# Remove invalid molecules
df = df[df["mol"].notnull()].copy()


# Match equivalent SMILES representations to their ESOL names
esol_lookup = {}

for _, row in df.iterrows():

    canonical = canonicalize_smiles(row["smiles"])

    if canonical:

        esol_lookup[canonical] = row["Compound ID"]


# ============================================================
# GENERATE FINGERPRINTS
# ============================================================

df["fp"] = df["mol"].apply(
    lambda m:
        AllChem.GetMorganFingerprintAsBitVect(
            m,
            2,
            2048
        )
)


# ============================================================
# FIND SIMILAR MOLECULES
# ============================================================

def find_similar(smiles):

    mol = Chem.MolFromSmiles(
        smiles
    )

    if mol is None:

        return []

    fp = AllChem.GetMorganFingerprintAsBitVect(
        mol,
        2,
        2048
    )

    similarities = []

    for _, row in df.iterrows():

        score = DataStructs.TanimotoSimilarity(
            fp,
            row["fp"]
        )

        canonical = canonicalize_smiles(row["smiles"])
        name = esol_lookup.get(canonical, "ESOL Compound")

        similarities.append(
            {
                "name": name,
                "smiles": row["smiles"],
                "similarity": round(score, 3)
            }
        )

    similarities.sort(
        key=lambda x: x["similarity"],
        reverse=True
    )

    return similarities[:5]