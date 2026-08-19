import { router, publicProcedure } from "./trpc.js";
import { crearProyecto, listarProyectos } from "../../packages/contracts/src/proyecto.js";


export const proyectosRouter = router({

    listar: publicProcedure
        .input(listarProyectos)
        .query(({ input, ctx }) => {
            return ctx.proyectos.listar(input)
        }),

    crear: publicProcedure
        .input(crearProyecto)
        .mutation(({ input, ctx }) => {
            return ctx.proyectos.crear(input)
        })
})