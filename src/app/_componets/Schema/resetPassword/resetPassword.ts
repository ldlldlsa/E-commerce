
import * as z from "zod"

export const  resetPasswordSchema = z.object({
    email:z.email().nonempty('this field is required '),
    newPassword:z.string().nonempty('this field is required ').min(6, 'minimum is 6 '),

})


export type resetPasswordType= z.infer< typeof resetPasswordSchema >
