import React, {useState} from "react";

function SmilesInput({setData}){

const [smiles,setSmiles] = useState("");


const predictDrug = async()=>{
console.log("Button clicked");

try{

const response = await fetch(
"http://127.0.0.1:8000/predict",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
smiles:smiles
})
}
);


const result = await response.json();

console.log(result);

setData(result);


}

catch(error){

console.log(error);

}


}


return(

<div className="card">

<h2>🧪 Molecule Input</h2>


<input

type="text"

placeholder="Enter SMILES e.g. CCO"

value={smiles}

onChange={(e)=>setSmiles(e.target.value)}

/>


<button onClick={predictDrug}>
Analyze Molecule
</button>


</div>

)

}


export default SmilesInput;