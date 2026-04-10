import Elysia from "elysia";
import z from 'zod/v4';
import { surveySchema } from "../shared/shemas/survey";

let survey = [
    {
        id:`1`,
        first:`8`,
        second:`Билайн`,
        third:`1350`
    }
]

export const surveyRouter = new Elysia({
    prefix: `/survey`,
})
.get(`/`, async () => {
    return survey
})
.get(`/:id`, async ({ params }) => {
    return survey.find((cat) => cat.id === params.id);
}, {
    params: z.object({
        id: z.string(),
    }),
},
)
.post(`/`, async ({ body }) => {
    survey.push(body)
}, {
    body: surveySchema
    },
)
.put(
    `/:id`,
    async ({ params, body }) => {
        survey = survey.filter((cat) => cat.id !== params.id);
        survey.push(body);
}, {
    params: z.object({
        id: z.string()
    }),
    body: surveySchema
    },
)
.delete("/:id", async ({ params }) => {
    survey = survey.filter((cat) => cat.id !== params.id)
}, {
    params: z.object({
        id: z.string(),
    }),
},
)