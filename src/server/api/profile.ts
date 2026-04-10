import Elysia from "elysia";
import z from 'zod/v4';
import { profileSchema } from "../shared/shemas/profile";

let profile = [
    {
        id:`1`,
        name:`Ксения`,
        surname:`Умолчим`,
        number:`+7(999)465-29-59`,
        email:`fghlkjghj@gmail.com`
    }
]

export const profileRouter = new Elysia({
    prefix: `/profile`,
})
.get(`/`, async () => {
    return profile
})
.get(`/:id`, async ({ params }) => {
    return profile.find((cat) => cat.id === params.id);
}, {
    params: z.object({
        id: z.string(),
    }),
},
)
.post(`/`, async ({ body }) => {
    profile.push(body)
}, {
    body: profileSchema
    },
)
.put(
    `/:id`,
    async ({ params, body }) => {
        profile = profile.filter((cat) => cat.id !== params.id);
        profile.push(body);
}, {
    params: z.object({
        id: z.string()
    }),
    body: profileSchema
    },
)
.delete("/:id", async ({ params }) => {
    profile = profile.filter((cat) => cat.id !== params.id)
}, {
    params: z.object({
        id: z.string(),
    }),
},
)