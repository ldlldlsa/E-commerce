
"use server"

import { updatePasswordType } from "@/app/_componets/Schema/updatePassword/updatePassword";
import { getMyToken } from "@/utilites/getMyToken";

export default async function updatePassword ( value:updatePasswordType ){

const token = await getMyToken()
if(!token) throw new Error("Authentication token is missing.");



const res = await fetch("https://ecommerce.routemisr.com/api/v1/users/changeMyPassword", {

method: "PUT",
headers:{ 
    token,
    "Content-Type": "application/json" 

},

body: JSON.stringify({currentPassword:value.currentPassword , password:value.password , rePassword:value.rePassword})


})


const payload = await res.json()


return payload ;

}