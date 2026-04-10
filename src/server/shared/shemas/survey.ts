import z from 'zod/v4';

export const surveySchema = z.object({
    id: z.string(),
    first: z
        .string({ message:`Как часто вы используете интернет? 1 - крайне редко, 10 - практически 24/7`})
        .min(1, `Значение должно быть от 1 до 10`)
        .max(10, `Значение должно быть от 1 до 10`),
    second: z
        .string({ message:`Каким опрератором вы пользуетесь?`}),
    third: z
        .string({ message:`Сколько Вы платите за тариф в рублях?`})
})