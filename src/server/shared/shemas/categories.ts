import { z } from "zod/v4";

export const CategorySchema = z.object({
    id: z.string({ message: `Нужен Id` }),
    name: z.string({ message: `Нужно имя` })
})

