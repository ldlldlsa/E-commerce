"use client"

import getBrands from "@/api/getAllBrands"
import { brandData } from "@/types/brandType"
import Image from "next/image"
import { useEffect , useState } from "react"


export default function Brand() {
 
const [brands , setBrands]= useState([])



async function getTheBrands(){


const res = await getBrands()


if(res?.data){

  setBrands(res.data)

}


}



useEffect(()=> {

getTheBrands()



}, [])

  return (
<>

<h1> brands </h1>

<div className=" container mx-auto md:w-1/3 lg:w-1/4 flex flex-wrap">

{brands.map((brand:brandData)=> {

return <div key={brand._id } className="flex flex-wrap md:w-1/3 lg:w-1/4 " >  


<div className='p-4 '>

<Image src={brand.image} alt='' width='500' height='500'  />


</div>

 </div>


})}



</div>


</>


  )

}
