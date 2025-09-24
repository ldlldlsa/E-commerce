"use client"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { CheckoutSchema, CheckoutSchemaType } from '../../_componets/Schema/checkout/checkout.Schema'
import checkoutOnline from '@/checkout.Action/checkoutOnline.Action'
import { useParams } from 'next/navigation'


export default function CheckOut() {

const {id} : {id:string} = useParams()

      const form = useForm ({
  
    defaultValues:{
      details:'',
      phone:'',
      city:'',
 

    },
  
    resolver: zodResolver(CheckoutSchema)
  
  })


async function handlePayment (values:CheckoutSchemaType) {


const res = await checkoutOnline(id ,"" , values)
console.log(res)
// console.log(res.session.url)
if(res.status === 'success' ){

console.log(res.session.url)
window.location.href= res.session.url

}



}

    

    return (
  
  <>
  <div className='w-1/2 mx-auto my-10'>
  <Form {...form}>
    <h1 className='text-center text-3xl font-bold'> Checkout Now </h1>
<form onSubmit={form.handleSubmit(handlePayment)}>

<div className='mt-3'>

<FormField
  control={form.control}
  name="details"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Details:</FormLabel>
      <FormControl>
        <Input type='text' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


</div>


<div className='mt-3'>

<FormField
  control={form.control}
  name="phone"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Phone:</FormLabel>
      <FormControl>
        <Input type='tel'  {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


</div>



<div className='mt-3'>

<FormField
  control={form.control}
  name="city"
  render={({ field }) => (
    <FormItem>
      <FormLabel>City:</FormLabel>
      <FormControl>
        <Input type='tel'  {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


</div>




<Button className=' w-full mt-4  py-5'> Pay Now </Button>


</form>

</Form>


  </div>


  </>


  )


}

