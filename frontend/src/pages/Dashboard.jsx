import React,{useState} from "react";

import SmilesInput from "../components/SmilesInput";
import PropertyCard from "../components/PropertyCard";
import MoleculeViewer from "../components/MoleculeViewer";
import AIAnalysis from "../components/AIAnalysis";


function Dashboard(){

const [data,setData]=useState(null);


return(

<div className="dashboard">


<h1>
🧬 NeoDrug AI
</h1>

<p>
AI Powered Drug Discovery & Molecular Design
</p>



<SmilesInput setData={setData}/>



<div className="grid">


<MoleculeViewer 
data={data}
/>


<PropertyCard 
data={data}
/>


<AIAnalysis
data={data}
/>


</div>


</div>


)

}


export default Dashboard;