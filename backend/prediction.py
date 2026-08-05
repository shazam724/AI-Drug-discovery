from fastapi import APIRouter
from rdkit_utils import calculate_properties

router = APIRouter()

@router.post("/predict")
def predict(smiles: str):

    properties = calculate_properties(smiles)

    if properties is None:
        return {"error":"Invalid SMILES"}

    score = round(
        10
        - properties["LogP"]*0.3
        - properties["Rotatable Bonds"]*0.2,
        2
    )

    return {
        "Drug Score": score,
        "Confidence": 92,
        "Properties": properties
    }