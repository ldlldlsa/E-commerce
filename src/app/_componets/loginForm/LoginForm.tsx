"use client"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
// import axios from 'axios'
// import { toast } from "sonner"
import { loginSchema, loginSchemaType } from '../Schema/loginSchema/loginSchema'
import {signIn} from "next-auth/react"
import { toast } from "sonner"



export default function LoginForm() {

  const [isLoading , setIsLoading]= useState(false)

      const form = useForm <loginSchemaType>({
  
    defaultValues:{
      email:'',
      password:'',
 

    },
  
    resolver: zodResolver(loginSchema)
  
  })


async function handleLogin (values:loginSchemaType){
  
  setIsLoading(true)

// console.log(values)

const response = await signIn("credentials" ,
 {
email: values.email,
password: values.password ,
redirect: false ,
callbackUrl: '/'
}) 

console.log(response)

if(response?.ok){

  // toast 
  // go home 
toast.success("you log in successfully ❤ " ,{
position: 'top-center',
duration: 3000,

})

  setIsLoading(false)

window.location.href='/'


}

else{

// toast

toast.error(response?.error + "💔" ,{

  position:'top-center',
  duration:3000



})


  setIsLoading(false)


}



}

    

    return (
  
  <>
  
  <Form {...form}>
    <h1 className='text-center text-3xl font-bold'>Login Now </h1>
<form onSubmit={form.handleSubmit(handleLogin)}>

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




<Button className=' w-full mt-4  py-5 bg-[#0aad0a] hover:bg-green-800  '> {isLoading? <span className=" text-white font-bold"> Loading.... </span> : "Login Now "} </Button>


</form>

</Form>


  </>


  )


}

