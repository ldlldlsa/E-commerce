"use server"

import { getMyToken } from "@/utilites/getMyToken"



export async function removeAllItems(){


    const token = await getMyToken();
     if (!token) throw new Error("Authentication token is missing.");
    


    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart` , {

method: "DELETE",
headers:{token}

    })

    const payload = res.json()

    return payload


}

