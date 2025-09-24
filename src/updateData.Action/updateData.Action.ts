"use server"

import { userInfo } from "@/types/grtLoggedUserInfo";
import { getMyToken } from "@/utilites/getMyToken"

export default async function updateLoggedUserAction(value:userInfo){

const token = await getMyToken()
if(!token) throw new Error("Authentication token is missing.");



const res = await fetch(`https://ecommerce.routemisr.com/api/v1/users/updateMe/` , {

method:"PUT",

headers:{

token,
"Content-Type": "application/json"


},


body: JSON.stringify({
name: value.name,
email: value.email,
phone: value.phone
})




})


const payload = res.json();
return payload;







}