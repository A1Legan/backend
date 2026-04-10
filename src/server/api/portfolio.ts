import Elysia from "elysia";
import z from 'zod/v4';
import { portfolioSchema } from "../shared/shemas/portfolio"

let portfolio = [
    {
        id: `1`,
        name:`Екатерина`,
        surname:`Абрамова`,
        expirience:`Я капитальная бездельница, мне нужно написать здесь текста на 100+ символов, поэтому я решила, что буду просто описывать наскоьлько я люблю ничего не делать`,
        skills:`Я умею спрашивать у Влада, как он сделал тот или иной сайт, но зато Алексей Александрович пишет мне "Умничка", пока Влада оставляет в игноре, спрашивая только иногда, есть ли у него очередная 301 почта для его учеников`
    }
]

export const portfolioRouter = new Elysia({
    prefix: `/portfolio`,
})
.get(`/`, async () => {
    return portfolio
})
.get(`/:id`, async ({ params }) => {
    return portfolio.find((cat) => cat.id === params.id);
}, {
    params: z.object({
        id: z.string(),
    }),
},
)
.post(`/`, async ({ body }) => {
    portfolio.push(body)
}, {
    body: portfolioSchema
    },
)
.put(
    `/:id`,
    async ({ params, body }) => {
        portfolio = portfolio.filter((cat) => cat.id !== params.id);
        portfolio.push(body);
}, {
    params: z.object({
        id: z.string()
    }),
    body: portfolioSchema
    },
)
.delete("/:id", async ({ params }) => {
    portfolio = portfolio.filter((cat) => cat.id !== params.id)
}, {
    params: z.object({
        id: z.string(),
    }),
},
)