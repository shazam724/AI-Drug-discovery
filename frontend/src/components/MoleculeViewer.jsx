import React from "react";


function MoleculeViewer({data}) {


return (

<div className="card">

<h2>
🧬 Molecule Structure
</h2>


{
data && data.molecule_image ?

<img
src={`data:image/png;base64,${data.molecule_image}`}
alt="Molecular Structure"
style={{
width:"400px",
borderRadius:"15px"
}}
/>

:

<p>
Enter SMILES and analyze molecule
</p>

}


</div>

);

}


export default MoleculeViewer;