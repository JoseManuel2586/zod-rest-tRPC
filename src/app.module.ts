import { Module } from "@nestjs/common"
import { ProyectosController } from "./rest/proyectos.controller.js"
import { ProyectosService } from "./rest/proyectos.service.js"

@Module({
    imports: [],
    controllers: [ProyectosController],
    providers: [ProyectosService],
})

export class AppModule { }