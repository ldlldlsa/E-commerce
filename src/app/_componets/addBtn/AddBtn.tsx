"use client"


import addToCart from '@/cartAction/addToCart.Action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext'
import React, { useContext } from 'react'
import { toast } from 'sonner'

export default function AddBtn({id} : {id: string} ) {

const context = useContext(CartContext);

if(!context) throw new Error("Not Exist")

const {numberOfCartItem , setNumberOfCartItem } = context ;


 async function cheekAddCart(){

    const res = await addToCart(id)

if (res.status === 'success'){
setNumberOfCartItem(numberOfCartItem + 1)
toast.success(res.message , {
position:'top-center',
duration:3000


});


}

else{

   toast.error('cannot add product to your cart right now  ', {
position:'top-center',
duration:3000

});

}



}


    return (
   <>
   
      <Button onClick={()=> cheekAddCart()} className='w-full text-white bg-[#0aad0a] hover:bg-green-800  cursor-pointer ' variant="outline">Add to cart</Button>

   
   </>



  )
}
