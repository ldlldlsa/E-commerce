"use client";

import { removeAllItems } from "@/cartAction/delereAllCart";
import getLoggedUserCart from "@/cartAction/getLoggedusercart";
import { removeCartItem } from "@/cartAction/removeCartItem";
import updateQuantity from "@/cartAction/updateQuantity";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import { cartProduct } from "@/types/cart.type";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "sonner";


export default function Cart() {

  const context = useContext(CartContext)
if(!context) throw new Error("Not Exist")

  const {numberOfCartItem , setNumberOfCartItem} = context ;


  const [products, setProducts] = useState([]);
  const [isLoading, setisLoading]= useState(true)
const  [isDisable , setDisable]= useState(false)
const [loadingUpdate , setLoadingUpdate] = useState(false)
const [currentId , setCurrentId] = useState('')
const [totalPrice , setTotalprice] = useState(0)
const [cartId , setCartId]= useState('')



  async function getLoggedCart() {


    try {
setisLoading(true)
const res = await getLoggedUserCart();
setTotalprice(res.data.totalCartPrice)

// console.log(res.data.totalCartPrice)

  if(res?.status === "success"){
setisLoading(false)
 setProducts(res.data.products);
 console.log(res.cartId)
 setCartId(res.cartId)

}

  
    } catch (error) {
      setisLoading(false)

console.log(error)

    }

    
  }



 async function removeItem(id : string){

  setDisable(true)

const res = await removeCartItem(id)

if(res.status === "success"){

  setProducts(res.data.products)
  toast.success('Deleted successfully' , {
position: "top-center",
duration: 3000

  });


  let sum = 0 ;
  res.data.products.forEach((product:cartProduct)=> {

 sum += product.count;



  })

   




setNumberOfCartItem( sum)
setDisable(false)
getLoggedCart()


}
else{

    toast.error("can't delete this product right now!! " , {
position: "top-center",
duration: 3000

  });


setDisable(false)

}




}


 async function updateCount(id : string , count :string , sign: string){

setDisable(true)
setLoadingUpdate(true)
setCurrentId(id)

try {

  const res = await updateQuantity(id , count )
if(res?.status === "success"){

  setProducts(res.data.products)

toast.success('Updated quantity successfully ' , {
position: "top-center",
duration: 3000

})


if( sign === '+' ){

  setNumberOfCartItem(numberOfCartItem +1)

}

else{

    setNumberOfCartItem(numberOfCartItem -1)

}



setDisable(false)
setLoadingUpdate(false)
getLoggedCart()


}



else{
toast.success(' cannot  Updated quantity now' , {
position: "top-center",
duration: 3000

})

setDisable(false)
setLoadingUpdate(false)


}


} catch (error) {
  
  console.log(error)
  setDisable(false)

}
  


}


async function clear(){


  try {
    
    const res = await removeAllItems()
console.log(res)

if(res.message === "success"){
  setProducts([])
  setNumberOfCartItem(0)
toast.success("ALL CART DELETED SUCCESSFULLY " , {
position: "top-center", 
duration: 3000

})

}


else{


toast.error(" CAN'T DELETED THIS ITEMS  " , {
position: "top-center", 
duration: 3000

})

}



  }
  
  
  catch (error) {

    console.log(error)


  }








}



  useEffect(() => {
    getLoggedCart();
  }, []);




if(isLoading)
return <h1 className="text-center text-black py-8 text-2xl"> LOADING...  </h1>



  return (
    <>
      <div className="w-2/3 mx-auto my-12">
       
      
        { products?.length > 0 ?  <div className=" my-5 ">

  <div className="flex justify-end my-4">
            <Button onClick={()=> clear()} className="bg-red-500 rounded-2xl hover:bg-red-700  ">Remove all cart </Button>
           </div>
<h1 className="text-center font-bold"> total price : <span className='text-xl font-bold text-purple-600'>  {totalPrice}</span> EGP </h1>

</div>
 : ""      }
       
        {products?.length > 0 ? ( 
          <>
    
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-16 py-3">
                      images
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Product
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Qty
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
                  {products.map((product:cartProduct) => {
              
               return (
                      <>
                        <tr key={product.product._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                          <td className="p-4">
                           
                            {
                    
                            <div className=" w-[100px] ">
                                <Image
                                  src={product.product.imageCover}
                                  alt=""
                                  width={500}
                                  height={500}
                                />
                              </div>
                            }
                          </td>
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                                 
                            {product.product.title }
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <button
                               disabled={isDisable}
                              onClick={()=> updateCount(`${product.product._id}`, `${product.count - 1}` , "-")}
                               className="inline-flex disabled:bg-slate-300 items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                                type="button"
                              >
                                <span className="sr-only">Quantity button</span>
                                <svg
                                  className="w-3 h-3"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 18 2"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M1 1h16"
                                  />
                                </svg>
                              </button>
                              <div>
                             
                             {`${currentId} ` === product.product._id && loadingUpdate ?  <i className="fas fa-spinner fa-spin"> </i> :  <span> {product.count} </span>  }

                              </div>
                              <button
                                disabled={isDisable}
                                onClick={()=> updateCount(product.product._id,  `${product.count+1 }`, '+')  }
                               className="inline-flex  disabled:bg-slate-300 items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                                type="button"
                              >
                                <span className="sr-only">Quantity button</span>
                                <svg
                                  className="w-3 h-3"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 18 18"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 1v16M1 9h16"
                                  />
                                </svg>
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                            {product.price * product.count } EGP
                          </td>
                          <td className="px-6 py-4">
                            <button 
                            className=" block text-red-600 cursor-pointer font-bold disabled:bg-slate-900 disabled:p-2 disabled:rounded-2xl disabled:text-white disabled:cursor-default "
                          disabled={isDisable}
                             onClick={()=> removeItem(product.product.id) }
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      
  
                      </>
                    );
                  })}
          
</tbody>

</table>
           
      
<Link href={`/checkout/${cartId}`}> 

<Button className="w-full bg-green-600 my-5 p-8 hover:bg-green-800 "> Checkout Now </Button>

 </Link>          
            </div>
          </>
        ) : (
          <>
     
            <h1 className="text-center text-red-500 my-8 text-3xl">NO PRODUCT ADDED YET !!</h1>
          </>
        )}
    
  
      </div>
  
  
  


    </>


);

}