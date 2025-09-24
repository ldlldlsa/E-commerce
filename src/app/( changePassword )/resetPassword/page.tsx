"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import resetPasswordAction from "@/forgotPassword.Action/resetPassword";
import { useRouter } from "next/navigation";
import { resetPasswordSchema, resetPasswordType } from "@/app/_componets/Schema/resetPassword/resetPassword";

export default function ResetPassword() {
  
 const router = useRouter()

  const [isDisable , setIsDisable] = useState(false)
  
  
  
  const form = useForm({
    defaultValues: {
     email:'',
     newPassword:''

    },

    resolver: zodResolver(resetPasswordSchema)
  });

  async function handleResetPassword(value:resetPasswordType) {

    setIsDisable(true)  
    // console.log(value);

    const {token} = await resetPasswordAction(value);
    console.log(token);


if(token){

    router.push('/')

}

setIsDisable(false)

 
}

  return (
    <>
      <div className="w-[50%] my-12 mx-auto ">
        <h2 className='text-center text-2xl my-5'> Reset your password </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleResetPassword)}>
            
            <div className="mt-3">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="email"
                        {...field}
                        placeholder="Enter Your email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>


   <div className="mt-3">
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                                                placeholder="Enter new password"

                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>


            <Button disabled={isDisable} className=" w-full mt-4  py-5 bg-green-500 hover:bg-green-700 disabled:bg-slate-500 disabled:text-white "> Submit Your Email </Button>
          </form>
        </Form>
      </div>
    </>
  );
}
