
"use client"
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
import verifyCodeResetPassword from "@/forgotPassword.Action/verifyPassword.Action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { resetCodeType } from "@/types/resetCode";

export default function VerifyResetPassword() {
  
const [isDisable , setIsDisable] = useState(false)

const router = useRouter()

  const form = useForm({
    defaultValues: {
      resetCode: "" 
    },

  });

  async function handleVerifyPassword(value:resetCodeType) {
    setIsDisable(true)
    // console.log(value);

    const res = await verifyCodeResetPassword(value);

    console.log(res);

if (res.status === 'Success'){ 

toast.success('verification successfully ',{
position:'top-center',
duration:3000


});

router.push('/resetPassword')

    setIsDisable(false)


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
        <h2 className='text-center text-2xl my-5'> Enter your verify code </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleVerifyPassword)}>
            <div className="mt-3">
              <FormField
                control={form.control}
                name="resetCode"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="text"
                        {...field}
                        placeholder="Enter Your verify code"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button disabled={isDisable}  className=" w-full mt-4  py-5 bg-green-500 hover:bg-green-700 disabled:bg-slate-500 disabled:text-white"> Submit Your verify code </Button>
          </form>
        </Form>
      </div>
    </>
  );
}
