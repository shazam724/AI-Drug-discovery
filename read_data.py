import pandas as pd

data = pd.read_csv("dataset/esol.csv")

print("Shape of Dataset:")
print(data.shape)

print("\nColumn Names:")
print(data.columns)

print("\nMissing Values:")
print(data.isnull().sum())

print("\nData Types:")
print(data.dtypes)