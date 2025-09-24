
import * as z from "zod"

export const  loginSchema = z.object({
    email:z.email().nonempty('this field is required '),
    password:z.string().nonempty('this field is required ').min(6, 'minimum is 6 '),

})


export type loginSchemaType = z.infer<typeof loginSchema>