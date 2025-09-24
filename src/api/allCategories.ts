"use server"
export default async function allCategories(){

const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
const {data} = await res.json()

return data ;


}  