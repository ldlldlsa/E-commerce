"use server"

import { getMyToken } from "@/utilites/getMyToken"

export default async function getDataFromWishList(){
    


const token = await getMyToken()
if(!token) throw new Error("not exist")

    const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
   method:"GEt",
headers: {
token,
"Content-Type": "application/json"
}
    })

const payload = await res.json()

return payload ;


} 