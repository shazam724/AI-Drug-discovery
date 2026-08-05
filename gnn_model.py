import torch
import torch.nn.functional as F
from torch_geometric.nn import GCNConv
from torch_geometric.data import Data

# Graph
x = torch.tensor([
    [6],
    [6],
    [8]
], dtype=torch.float)

edge_index = torch.tensor([
    [0,1,1,2],
    [1,0,2,1]
], dtype=torch.long)

graph = Data(x=x, edge_index=edge_index)

# GNN Model
class GNN(torch.nn.Module):

    def __init__(self):
        super().__init__()

        self.conv1 = GCNConv(1,16)
        self.conv2 = GCNConv(16,8)

    def forward(self,data):

        x = self.conv1(data.x,data.edge_index)
        x = F.relu(x)

        x = self.conv2(x,data.edge_index)

        return x

model = GNN()

output = model(graph)

print(output)