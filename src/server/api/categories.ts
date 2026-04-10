import Elysia from "elysia";
import z from 'zod/v4';
import { CategorySchema } from "../shared/shemas/categories";

let categories = [
    {
        id: "1",
        name: "TV",
    },
]

export const categoriesRouter = new Elysia({
    prefix: `/categories`,
})
.get(`/`, async () => {
    return categories
})
.get(`/:id`, async ({ params }) => {
    return categories.find((cat) => cat.id === params.id);
}, {
    params: z.object({
        id: z.string(),
    }),
},
)
.post(`/`, async ({ body }) => {
    categories.push(body)
}, {
    body: CategorySchema
    },
)
.put(
    `/:id`,
    async ({ params, body }) => {
        categories = categories.filter((cat) => cat.id !== params.id);
        categories.push(body);
}, {
    params: z.object({
        id: z.string()
    }),
    body: CategorySchema
    },
)
.delete("/:id", async ({ params }) => {
    categories = categories.filter((cat) => cat.id !== params.id)
}, {
    params: z.object({
        id: z.string(),
    }),
},
)