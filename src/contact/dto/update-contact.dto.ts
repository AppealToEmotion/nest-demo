import z from 'zod';

import { createContactSchema } from './create-contact.dto.js';

export const updateContactSchema = createContactSchema.partial();

export type UpdateContactDto = z.infer<typeof updateContactSchema>;
