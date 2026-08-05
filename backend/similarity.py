from fastapi import APIRouter

router = APIRouter()

@router.post("/similarity")
def similarity(smiles:str):

    return {

        "Similar Molecules":[

            {"name":"Compound A12","score":0.91},
            {"name":"Compound B07","score":0.87},
            {"name":"Compound C21","score":0.82}
        ]
    }
