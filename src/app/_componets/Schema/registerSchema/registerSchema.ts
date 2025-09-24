
import * as z from "zod"

export const  registerSchema = z.object({
    name:z.string().nonempty('this field is required ').min(2 , 'minimum length is 2 ')
    .max(10, 'max length is 10'),
    email:z.email().nonempty('this field is required '),
    password:z.string().nonempty('this field is required ').min(6, 'minimum is 6 '),
    rePassword:z.string().nonempty('this field is required '),
    phone:z.string().regex(/^01[0125][0-9]{8}$/)

}).refine((object)=> object.password=== object.rePassword ,{ // refine >> return condition 

    path:['rePassword'],
    error: "password and rePassword not match "

})


export type registerSchemaType = z.infer<typeof registerSchema>