  import React from 'react'

import getProduct from '@/api/getProducts'
// import { getSingleProduct } from '@/api/getSingleProduct.api';
import SingleProduct from '../_componets/singleProduct/SingleProduct';
import { productType } from '@/types/product.type';



  export default async function Products() {

   
    const res = await getProduct() 

    return (


<>

<div className="container flex flex-wrap mx-auto my-12">
 
{res.map((currentProduct: productType)=> {

return <div className=' w-full md:w-1/2 lg:w-1/4   text-center xl:w-1/5' key={currentProduct._id}>
<div className='p-3'>

<SingleProduct product={currentProduct}/>

</div>


</div>




})}





</div>



</>





    )












  }