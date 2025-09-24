"use server"

import { getMyToken } from "@/utilites/getMyToken"

export default async function deleteFromWishList(cartId:string){
    

const token = await getMyToken()
if(!token) throw new Error("not exist")

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${cartId}`, {
   method:"DELETE",
headers: {
token,
"Content-Type": "application/json"
},

body: JSON.stringify({productId:cartId })

    })

const payload = await res.json()

return payload ;


}