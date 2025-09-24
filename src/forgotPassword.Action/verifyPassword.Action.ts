
"use server"

import { resetCodeType } from "@/types/resetCode";

export default async function verifyCodeResetPassword ( value :resetCodeType  ){

    

const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", {

method: "POST",
headers:{ "Content-Type": "application/json"  },

body: JSON.stringify({resetCode:value.resetCode})


})


const payload = await res.json()


return payload ;

}