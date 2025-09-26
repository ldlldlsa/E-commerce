'use client'
import React from 'react'
import img2 from '../../../../public/images/slider-image-2.jpeg'
import img3 from '../../../../public/images/slider-image-3.jpeg'
import img4 from '../../../../public/images/grocery-banner.png'
import img5 from '../../../../public/images/grocery-banner-2.jpeg'


import Image from 'next/image'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules'


export default function MainSlider() {
  return (
    <>


<div className=' hidden md:block w-[80%] mx-auto my-8 md:flex  '>
<div className='w-3/4 '>
 <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]} 
     autoplay={{delay: 2000}}
    >
      <SwiperSlide>
        <Image src={img5} alt="ff" className='w-full object-cover h-[400px]  ' />
      </SwiperSlide>
      
      <SwiperSlide>
        <Image src={img4} alt="ff" className='w-full object-cover h-[400px] ' />
      </SwiperSlide>
      
      <SwiperSlide>
        <Image src={img3} alt="ff" className='w-full object-cover h-[400px] ' />
      </SwiperSlide>
      
    

    </Swiper>




</div>


<div className='w-1/4'>

<Image src={img2} alt="ff" className='w-full  object-cover h-[200px] ' />
<Image src={img3} alt="ff" className='w-full  object-cover h-[200px] ' />

</div>

</div>




<div className=' md:hidden w-[90%] mx-auto my-8 '>
<div>
 <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]} 
     autoplay={{delay: 2000}}
    >
      <SwiperSlide>
        <Image src={img5} alt="ff" className='w-full object-cover h-[400px]   ' />
      </SwiperSlide>
      
      <SwiperSlide>
        <Image src={img4} alt="ff" className='w-full object-cover h-[400px]  ' />
      </SwiperSlide>
      
      <SwiperSlide>
        <Image src={img3} alt="ff" className='w-full object-cover h-[400px] ' />
      </SwiperSlide>
      
    

    </Swiper>




</div>


</div>







    </>
  )
}
