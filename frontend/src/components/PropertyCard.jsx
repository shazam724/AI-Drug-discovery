import React from "react";


function PropertyCard({data}){


if(!data){

return (

<div className="card">

<h2>💊 Drug Properties</h2>

<p>
Analyze a molecule to see properties
</p>

</div>

)

}



return (

<div className="card">


<h2>💊 Drug Properties</h2>


<div className="property">

<h3>Molecular Weight</h3>

<p>
{data.molecular_weight} g/mol
</p>

</div>



<div className="property">

<h3>LogP</h3>

<p>
{data.logP}
</p>

</div>



<div className="property">

<h3>Drug Likeness</h3>

<p>
{data.drug_likeness}
</p>

</div>


</div>

)


}


export default PropertyCard;