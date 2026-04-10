import Elysia from "elysia";
import { categoriesRouter } from "./categories";
import { portfolioRouter } from "./portfolio";
import { profileRouter } from "./profile";
import { surveyRouter } from "./survey";

export const app = new Elysia({
    prefix: "/api",
})
    .use(categoriesRouter)
    .use(portfolioRouter)
    .use(profileRouter)
    .use(surveyRouter)