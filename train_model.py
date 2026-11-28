import pandas as pd
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

# Load dataset
data = pd.read_csv("dataset/esol.csv")

# Input Features
X = data[
    [
        "Molecular Weight",
        "Number of Rings",
        "Number of Rotatable Bonds",
        "Polar Surface Area"
    ]
]

# Target Value
y = data["measured log solubility in mols per litre"]

# Split into Training and Testing data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Create Model
model = RandomForestRegressor(random_state=42)

# Train Model
model.fit(X_train, y_train)

# Make Predictions
predictions = model.predict(X_test)

# Evaluate Model
mae = mean_absolute_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

print("====================================")
print("Model Trained Successfully!")
print("====================================")
print("Mean Absolute Error :", round(mae, 3))
print("R2 Score            :", round(r2, 3))
import joblib

# Save the model
MODEL_PATH = Path(__file__).resolve().parent / "backend" / "models" / "drug_model.pkl"
MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
joblib.dump(model, MODEL_PATH)

print("Model saved successfully!")