import z from "zod";


export const createContactSchema=z.object({
        name:z.string().min(2).max(50),
    
        email:z.email().max(100),

        relationRole:z.string().min(2).max(100),

        phone:z.string().regex(/^1[3-9]\d{9}$/,'请输入正确的手机号'),

        remark:z.string().min(5).max(100),

})

export type CreateContactDto=z.infer<typeof createContactSchema>;