import z from "zod"



export  const updatePasswordSchema = z.object({

  currentPassword: z.string().nonempty('this field is required').min(6 , 'minimum length is 6') ,
     password:z.string().nonempty('this field is required').min(6 , 'minimum length is 6') ,
     rePassword:z.string().nonempty('this field is required').min(6 , 'minimum length is 6')
}).refine((object)=> object.password === object.rePassword ,{

    path:['rePassword'],
    error:"Password and rePassword are not match "
}  )


export type updatePasswordType = z.infer <typeof updatePasswordSchema >