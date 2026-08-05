import joblib
import pandas as pd

# Load trained model
model = joblib.load("models/drug_model.pkl")

# New molecule data
new_data = pd.DataFrame({
    "Molecular Weight": [180],
    "Number of Rings": [2],
    "Number of Rotatable Bonds": [3],
    "Polar Surface Area": [45]
})

# Predict
prediction = model.predict(new_data)

print("Predicted Solubility:", prediction[0])