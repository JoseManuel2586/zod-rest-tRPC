import {
    Controller,
    Get,
    Post,
    Patch,
    Body,
    HttpCode,
    Inject,
    Query,
    Param,
    ParseUUIDPipe,
    NotFoundException,
    Delete
} from "@nestjs/common"
import { crearProyecto, listarProyectos, actualizarProyecto } from "../../packages/contracts/src/proyecto.js"
import { ZodPipe } from "../common/zod.pipe.js"
import type { CrearProyecto, ListarProyectos, ActualizarProyecto } from "../../packages/contracts/src/proyecto.js"
import { ProyectosService } from "./proyectos.service.js"

@Controller({
    path: "proyectos",
    version: "1"
})
export class ProyectosController {

    constructor(
        @Inject(ProyectosService)
        private readonly svc: ProyectosService
    ) { }

    @Get()
    listar(
        @Query(new ZodPipe(listarProyectos))
        q: ListarProyectos
    ) {
        return this.svc.listar(q)
    }

    @Get(":id")
    buscar(
        @Param("id", new ParseUUIDPipe())
        id: string
    ) {
        const proyecto = this.svc.buscar(id)

        if (!proyecto) {
            throw new NotFoundException(`Proyecto ${id} no existe`)
        }
        return proyecto
    }

    @Post()
    @HttpCode(201)
    crear(
        @Body(new ZodPipe(crearProyecto))
        dto: CrearProyecto
    ) {
        return this.svc.crear(dto)
    }

    @Patch(":id")
    actualizar(
        @Param("id", new ParseUUIDPipe())
        id: string,

        @Body(new ZodPipe(actualizarProyecto))
        dto: ActualizarProyecto
    ) {
        const proyecto = this.svc.actualizar(id, dto)

        if (!proyecto) {
            throw new NotFoundException(`Proyecto ${id} no existe`)
        }
        return proyecto
    }

    @Delete(":id")
    @HttpCode(204)
    borrar(
        @Param("id", new ParseUUIDPipe())
        id: string
    ) {
        const eliminado = this.svc.borrar(id)

        if (!eliminado) {
            throw new NotFoundException(`Proyecto ${id} no existe`)
        }
    }

}