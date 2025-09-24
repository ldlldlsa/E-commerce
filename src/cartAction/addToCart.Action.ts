"use server"


import { getMyToken } from "@/utilites/getMyToken"

export default   async function addToCart (id : string){


try{




    const token = await getMyToken()

if (!token) throw new Error(' cannot add to cart right now  ')


 const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart` , {

method: 'POST',

headers: {
token,
"Content-Type" : "Application/Json"


} ,

body: JSON.stringify({productId: id})

}) ;


const payload = res.json()



return payload








}

catch (err){
 
return err


}





}