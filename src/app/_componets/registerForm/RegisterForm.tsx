
"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { registerSchema, registerSchemaType } from '@/app/_componets/Schema/registerSchema/registerSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { toast } from "sonner"



export default function RegisterForm() {
  
  const [isLoading , setIsLoading]= useState(false)

      const form = useForm({
  
    defaultValues:{
      name:'',
      email:'',
      password:'',
      rePassword:'',
      phone:''
  
    },
  
    resolver: zodResolver(registerSchema)
  
  })


 function handleRegister (formRegisterData:registerSchemaType){

  setIsLoading(true)
// call api here

 axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,formRegisterData )
.then((res)=>{
if(res.data.message==="success"){
toast.success('you login succesfuly' ,{
position:'top-center'

})

  setIsLoading(false)
window.location.href='/auth/login'

}

  

})

.catch((err)=>{

    setIsLoading(false)
  toast.error(err.response.data.message,{
position:'top-center',
duration:3000


  })

})




}

    
  
    return (
  
  <>
  
  <Form {...form}>
<form onSubmit={form.handleSubmit(handleRegister)}>
<div className='mb-5 '>
<FormField
  control={form.control}
  name="name"
  render={({ field }) => (
    <FormItem>
      <FormLabel>name:</FormLabel>
      <FormControl>
        <Input  {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

</div>

<div className='mt-3'>

<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email:</FormLabel>
      <FormControl>
        <Input type='email' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


</div>

<div className='mt-3'>

<FormField
  control={form.control}
  name="password"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Password:</FormLabel>
      <FormControl>
        <Input type='password'  {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


</div>


<div className='mt-3'>
<FormField
  control={form.control}
  name="rePassword"
  render={({ field }) => (
    <FormItem>
      <FormLabel>rePassword:</FormLabel>
      <FormControl>
        <Input type='password'  {...field} />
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
        <Input  {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>



</div>

<Button className=' w-full mt-4  py-5 bg-[#0aad0a]  hover:bg-green-800 cursor-pointer  '>  {isLoading? "Loading...." :"Register Now"} </Button>


</form>

</Form>



  </>


  )


}

