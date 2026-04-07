import Elysia from 'elysia';
import z from 'zod/v4';

export const app = new Elysia({
    prefix:'/api'
})
    .get('/getId/:id', async ({ params }) =>{
        return `Id is ${params.id}`;
    })

const schema = z.object({
    name: z
        .string({ message: `Введите имя` })
        .min(2, `Имя минимум из 2 букв`)
        .max(40, `Имя не может бытть больше 40 букв`),
    price: z.number(),
    description: z.string(),
})