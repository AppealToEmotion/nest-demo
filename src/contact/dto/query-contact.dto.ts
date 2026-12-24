import {z} from 'zod';

export const contactIdSchema=z.coerce.number().int().positive();


export const queryContactSchema=z.object({
       page:z.coerce.number().int().min(1).default(1),
       size:z.coerce.number().int().min(1).max(100).default(10),
})


export type QueryContactDto=z.infer<typeof queryContactSchema>