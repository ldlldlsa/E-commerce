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
import { useRouter } from "next/navigation";
import updatePassword from "@/forgotPassword.Action/updatePassword";
import { toast } from "sonner";
import { updatePasswordSchema, updatePasswordType } from "@/app/_componets/Schema/updatePassword/updatePassword";

export default function UpdateYourPassword() {
  
 const router = useRouter()

  const [isDisable , setIsDisable] = useState(false)
  
  const form = useForm({
    defaultValues: {
     currentPassword:'',
     password:'',
     rePassword: ''

    },

    resolver: zodResolver(updatePasswordSchema)
  });

  async function handleUpdatePassword(value : updatePasswordType) {
    setIsDisable(true)

    console.log(value);

    const res = await updatePassword(value)

    if (res.statusMsg === 'success'){
toast.success("Updated successfully",{

position:'top-center',
duration:2000

})

setIsDisable(false)
router.push('/')

    }


    else{


toast.error(res.message,{

position:'top-center',
duration:2000

})

setIsDisable(false)



    }


 
}

  return (
    <>
      <div className="w-[50%] my-12 mx-auto ">
        <h2 className='text-center text-2xl my-5'> Update Your Password </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleUpdatePassword)}>
            
            <div className="mt-3">
              <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                        placeholder="Enter Your Current Password"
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
                name="password"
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

 <div className="mt-3">
              <FormField
                control={form.control}
                name="rePassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                                                placeholder=" repate Your password"

                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>





            <Button disabled={isDisable} className=" w-full mt-4  py-5 bg-green-500 hover:bg-green-700 disabled:bg-slate-500 disabled:text-white "> Update the password  </Button>
          </form>
        </Form>
      </div>
    </>
  );
}
