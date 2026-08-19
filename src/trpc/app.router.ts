import { router } from "./trpc.js"
import { proyectosRouter } from "./proyectos.router.js"

export const appRouter = router({
    proyectos: proyectosRouter
})

export type AppRouter = typeof appRouter


