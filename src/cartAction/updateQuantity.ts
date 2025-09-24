"use server"

import { getMyToken } from "@/utilites/getMyToken";

export default async function updateQuantity(id:string , count:string  ) {

const theToken = await getMyToken() ;


const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , {

method: "PUT",
headers: {

token: theToken!,
"Content-Type" : "application/json"

},

body: JSON.stringify({count})

})
    
const payload= await res.json()

return payload ;



}