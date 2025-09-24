"use server"

import { CheckoutSchemaType } from "@/app/_componets/Schema/checkout/checkout.Schema"
import { getMyToken } from "@/utilites/getMyToken"



export default async function checkoutOnline(cartId:string , url=process.env.NEXT_URL , formValues:CheckoutSchemaType){


const token = await getMyToken()
if(!token) throw new Error("Authentication token is missing.");
 



const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,{

method: "POST",
headers:{ 

    token, 
    "Content-Type": "application/json"
     },

     body: JSON.stringify({

shippingAddress: formValues

     })



})


const payload = res.json()


return payload ;
    
}