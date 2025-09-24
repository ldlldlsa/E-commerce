import { getMyToken } from "@/utilites/getMyToken";


export default async function getLoggedUserCart() {



const myToken  = await getMyToken()

const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
method: "GET",
headers: {
token:myToken!,
    "Content-Type" : "application/json"
}
})

const payload = res.json()


return payload;



}