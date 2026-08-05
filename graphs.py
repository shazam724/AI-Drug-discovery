import pandas as pd
import matplotlib.pyplot as plt

data = pd.read_csv("dataset/esol.csv")

data.hist(figsize=(12,8))

plt.tight_layout()

plt.show()