import pandas as pd

data = pd.read_csv("dataset/esol.csv")

print(data.isnull().sum())