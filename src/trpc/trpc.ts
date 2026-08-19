import { initTRPC } from "@trpc/server";
import superjson from "superjson"

import type { ProyectosService } from "../rest/proyectos.service.js";

export type Context = {
    proyectos: ProyectosService
}

const t = initTRPC
    .context<Context>()
    .create({
        transformer: superjson
    })

export const router = t.router
export const publicProcedure = t.procedure

