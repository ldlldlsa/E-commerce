
export default async function getBrands(){


const res = fetch(`https://ecommerce.routemisr.com/api/v1/brands`)

const payload = (await res).json()

return payload

}