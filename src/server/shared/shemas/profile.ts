import z from "zod/v4";

export const profileSchema = z.object({
    id: z.string(),
    name: z
        .string({ message:`Ваше имя` })
        .min(2, `Имя не бывает менее 2 символов`)
        .max(15, `Имя не бывает более 15 символов`),
    surname: z
        .string({ message:`Вашаа фамилия` })
        .min(2, `Имя не бывает менее 2 символов`)
        .max(15, `Имя не бывает более 15 символов`),
    number: z
        .string({ message:`Ваш номер` }),
    email: z
        .string({ message:`Ваша почта`})
})
