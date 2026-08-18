import { Controller, Get, Post, Body, HttpCode, Inject } from "@nestjs/common"
import { crearProyecto } from "../../packages/contracts/src/proyecto.js"
import { ZodPipe } from "../common/zod.pipe.js"
import type { CrearProyecto } from "../../packages/contracts/src/proyecto.js"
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
    listar() {
        return this.svc.listar()
    }

    @Post()
    @HttpCode(201)
    crear(
        @Body(new ZodPipe(crearProyecto))
        dto: CrearProyecto
    ) {
        return this.svc.crear(dto)
    }
}