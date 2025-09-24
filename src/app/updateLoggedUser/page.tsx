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
import updateLoggedUserAction from "@/updateData.Action/updateData.Action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { userInfo } from "@/types/grtLoggedUserInfo";

  export default function UpdateLoggedUser() {

  

    const [isDisable , setIsDisable] = useState(false)

 const { data: session,  update } = useSession()


const router = useRouter()

      const form = useForm({
        defaultValues: {
          name: session?.user?.name || "",
      email: session?.user?.email || "",
      phone:"",
    
        }
    
      });
    
      async function handleLoggedUserData(value:userInfo) {

        setIsDisable(true)
  
       const res = await updateLoggedUserAction(value)
       console.log(res)
    

try {
  
if(res.message === "success"){

toast.success("Updated successfully" , {

position:"top-center",
duration:2000

}) 

console.log( session?.user?.name)
 

     if (session) {
          await update({
            user: {
              ...session.user,
              name: res.user?.name,
              email: res.user?.email,
              role: res?.user?.role,
            },
          });
        }


 setIsDisable(false)

router.push('/')


}



else{


toast.error(res.errors.msg  , {
position:"top-center",
duration:2000

})


 setIsDisable(false)

}

      
} 


catch (error) {

  console.log(error)
  
}





    }
    


    return (

<>

  <div className="w-[50%] my-12 mx-auto ">
        <h2 className='text-center text-2xl my-5'> Update Your Data </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLoggedUserData)}>
           
            <div className="mt-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="text"
                        {...field}
                        placeholder="Enter Your Name"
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="email"
                        {...field}
                        placeholder="Enter Your Email"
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
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        placeholder="Enter Your Phone Number"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>



            <Button  disabled={isDisable} className=" w-full mt-4  py-5 bg-green-500 hover:bg-green-700 disabled:bg-slate-500 disabled:text-white text-bold"> Submit </Button>
          </form>
        </Form>
      </div>




</>

)

}
