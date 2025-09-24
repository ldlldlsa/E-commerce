"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
// import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import ChangePassword from "@/forgotPassword.Action/changePassword.Action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {

const [isDisable , setIsDisable] = useState(false)
type ForgotPasswordFormValues = {
  email: string;
};

 const router =   useRouter()

  const form = useForm <ForgotPasswordFormValues>({
    defaultValues: {
      email: ""
    }

  
  });

  async function handleForgotPassword(value: ForgotPasswordFormValues ) {

    setIsDisable(true)
    const res = await ChangePassword(value.email);

    console.log(res);
  
if( res.statusMsg === "success"){

  // toast 
  // go reset 

  toast.success(res.message,{
position:"top-center",
duration:3000

  })

    setIsDisable(false)

router.push('/verifyResetPassword')

// window.location.href = '/verifyResetPassword'

}
   
else{

  toast.error(res.message,{
position:"top-center",
duration:3000

  })


    setIsDisable(false)

  
}










  
  }

  return (
    <>
      <div className="w-[50%] my-12 mx-auto ">
        <Form {...form}>
          <h1 className="text-center text-3xl font-bold"> Change Password </h1>
          <form onSubmit={form.handleSubmit(handleForgotPassword)}>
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
                        placeholder="Enter Your Email "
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
