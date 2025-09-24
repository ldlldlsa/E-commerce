"use server"

import { getMyToken } from "@/utilites/getMyToken";
export async function removeCartItem (id : string){

const theToken= await getMyToken() ;



const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
method: "DELETE",
headers: {
token : theToken!,
"ContentType": "application/json"
}

})

const payload= await res.json()


return payload









}

