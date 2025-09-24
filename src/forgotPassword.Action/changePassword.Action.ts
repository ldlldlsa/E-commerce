
"use server"

export default async function ChangePassword ( value : string ) {


const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", {

method: "POST",
headers:{ "Content-Type": "application/json"  },

body: JSON.stringify({email:value})


})


const payload = await res.json()


return payload ;

}