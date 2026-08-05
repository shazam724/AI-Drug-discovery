import streamlit as st
import pandas as pd
import joblib

# Load trained model
model = joblib.load("../models/drug_model.pkl")

st.title("AI-Powered Drug Discovery")

st.write("Predict Molecular Solubility")

mw = st.number_input("Molecular Weight", value=180.0)

rings = st.number_input("Number of Rings", value=2)

rotatable = st.number_input("Number of Rotatable Bonds", value=3)

psa = st.number_input("Polar Surface Area", value=45.0)

if st.button("Predict"):

    sample = pd.DataFrame({
        "Molecular Weight":[mw],
        "Number of Rings":[rings],
        "Number of Rotatable Bonds":[rotatable],
        "Polar Surface Area":[psa]
    })

    prediction = model.predict(sample)

    st.success(f"Predicted Solubility: {prediction[0]:.3f}")