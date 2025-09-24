import React from 'react'
  import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import Link from 'next/link'

import Image from 'next/image'
import { productType } from '@/types/product.type'
import AddBtn from '../addBtn/AddBtn'
// import relatedCategory from '@/productCategory/relatedCategory.Action'
import HeartIcont from './../wishList/heartIcon';

export default function SingleProduct( {product} : {product:productType}  ) {



return (
// design the card 
<>
<Card>
  <div className=' flex justify-end font-bold me-5  '> <HeartIcont cartId={product.id} /> </div>
  <Link href={`/products/${product.id}`} >
  <CardHeader >
    <CardTitle> <Image src={product.imageCover} alt='' width={500} height={500}/></CardTitle>
    <CardDescription>
      <p>{product.category.name}</p>
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p className='line-clamp-1 text-2xl'>{product.title}</p>

   <div className='flex justify-between w-full'>
<span>{product.price} EGP</span>
<span> <i className='fas fa-star text-yellow-400'></i> {product.ratingsAverage}</span>

   </div>
</CardContent>
</Link>
<CardFooter>


<AddBtn id={product.id }  />
  
  </CardFooter>

</Card>




</>



)
}
