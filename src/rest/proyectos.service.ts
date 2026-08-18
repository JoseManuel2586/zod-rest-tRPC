import { Injectable } from "@nestjs/common"
import type { CrearProyecto } from "../../packages/contracts/src/proyecto.js"

@Injectable()
export class ProyectosService {

    listar() {
        return {
            mensaje: "Listado de Proyectos"
        }
    }
    crear(dto: CrearProyecto) {
        return {
            mensaje: "Proyecto creado correctamente",
            proyecto: dto
        }
    }
}