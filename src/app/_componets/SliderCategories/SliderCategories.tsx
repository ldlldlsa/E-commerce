import allCategories from '@/api/allCategories'
import React from 'react'
import SwiperSlider from '../swiperSlid/SwiperSlider'

export default async function SliderCategories() {
 
const  data= await allCategories()
 
    return (
   
<>

<SwiperSlider data={data} />

</>


  )
}
