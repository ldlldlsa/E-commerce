"use client"

import { myData } from "@/types/wishListType";
import deleteFromWishList from "@/wishListAction/deleteFromWishList";
import getDataFromWishList from "@/wishListAction/getDataFromWishlist";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function WishList() {
  
    const [isData , setData] = useState([])
    const [isLoading , setIsLoading] = useState(false)
    const [isDisable , setIsDisable] = useState(false)
  


async function handleGetData(){
setIsLoading(true)

try {
   
    const res = await getDataFromWishList()

console.log(res)

if(res.status === "success"){


setData(res.data)

}

setIsLoading(false)

} 



catch (error) {
    console.log(error)
    setIsLoading(false)
    
}



  }
  

  async function removeItem (cartId : string){
setIsDisable(true)  


const res = await deleteFromWishList(cartId)

try {
   
    if(res.status === "success"){

toast.success(res.message,{
position:"top-center",
duration:2000
})

handleGetData()

if(res.status === "success"){

toast.success(res.message,{
position:"top-center",
duration:2000
})

handleGetData()
    setIsDisable(false)

}

}


} 


catch (error) {
   
   console.log(error)
    
}



  }






useEffect(()=>{

handleGetData()


}, [])



if(isLoading){

return <h1 className="text-center font-bold my-[20px] "> Loading...</h1>


}


    return (
    <>
      


<div className='w-[80%] mx-auto my-[20px]' >


{isData.length > 0 ?   <div className="relative overflow-x-auto shadow-md sm:rounded-lg"> 
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3">
         Image
        </th>
        <th scope="col" className="px-6 py-3">
          Product
        </th>
    
        <th scope="col" className="px-6 py-3">
          Price
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      
      { isData?.map((product: myData )=>   <tr key={product.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
     <td className="p-4 w-[100px]">
         
         <Image src={product.imageCover} alt='' width='500' height='500'   />

        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
        {product.title}
        </td>
       
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
       {product.price}
        </td>
        <td className="px-6 py-4">
          <button  disabled={isDisable} onClick={()=> removeItem(product.id)}  className="font-medium text-red-600 dark:text-red-500 hover:underline cursor-pointer  disabled:text-slate-400 disabled:bg-blue-950 disabled:p-3 disabled:rounded-full  "> Remove </button>
        </td>
     
       
      </tr> )}
      
    
    
    </tbody>
  </table>
</div>
 : <h2 className="text-center font-bold text-red-500  "> No product added to wish list  </h2>   }


</div>
    </>
 





);




}
