"use client"
import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';

import { Autoplay } from 'swiper/modules'
import { categoryType } from '@/types/category.type';
import Image from 'next/image';




export default function SwiperSlider({data} :{data:categoryType[]} ) {

 
  
    return (
    
<>

<div className='  container mx-auto my-4 hidden md:block lg:hidden  ' > 
<h1 className='text-slate-400 font-semibold pb-3'>Shop Popular Categories </h1>
<Swiper
      spaceBetween={0}
      slidesPerView={4}
      modules={[Autoplay]} 
     autoplay={{delay: 2000}}
    >
  
  {data.map((category:categoryType) => <SwiperSlide key={category._id}>

<Image src={category.image} alt='' width={500} height={500}  className='w-full object-cover  h-[200px]'/>

<p className='my-3 text-center  font-bold'>{category.name}</p>

      </SwiperSlide> )}
      
      
    

    </Swiper>


</div>


<div className='  container mx-auto my-4 hidden  lg:block' > 
<h1 className='text-slate-400 font-semibold pb-3'>Shop Popular Categories </h1>
<Swiper
      spaceBetween={0}
      slidesPerView={8}
      modules={[Autoplay]} 
     autoplay={{delay: 2000}}
    >
  
  {data.map((category:categoryType) => <SwiperSlide key={category._id}>

<Image src={category.image} alt='' width={500} height={500}  className='w-full object-cover  h-[200px]'/>

<p className='my-3 text-center  font-bold'>{category.name}</p>

      </SwiperSlide> )}
      
      
    

    </Swiper>


</div>





<div className=' md:hidden  container mx-auto my-4'>
<h1 className='text-slate-400 font-semibold pb-3'>Shop Popular Categories </h1>
<Swiper
      spaceBetween={0}
      slidesPerView={2}
      modules={[Autoplay]} 
     autoplay={{delay: 2000}}
    >
  
  {data.map((category:categoryType) => <SwiperSlide key={category._id}>

<Image src={category.image} alt='' width={500} height={500}  className='w-full object-cover  h-[200px]'/>

<p className='my-3 text-center  font-bold'>{category.name}</p>

      </SwiperSlide> )}
      
      
    

    </Swiper>


</div>







</>


  )
}
