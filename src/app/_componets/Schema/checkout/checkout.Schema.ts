
import * as z from "zod"

export const  CheckoutSchema = z.object({

details:z.string().min(10,'Details must be at least 10 characters long'),
phone:z.string().regex(/^(2|\+2)?01[1025][0-9]{8}$/).min(10,'Phone must be at least 10 characters long'),
city:z.string().min(3,'City must be at least 3 characters long'),   

})


export type CheckoutSchemaType = z.infer<typeof CheckoutSchema>