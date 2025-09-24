"use server"

import { getMyToken } from "@/utilites/getMyToken"

export default async function addToWishList(cartId:string){
    
    console.log(cartId)

const token = await getMyToken()
if(!token) throw new Error("not exist")

    const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
   method:"POST",
headers: {
token,
"Content-Type": "application/json"
},

body: JSON.stringify({productId:cartId })

    })

const payload = await res.json()

return payload ;


}