import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";


import type {
    CrearProyecto,
    ActualizarProyecto,
    ListarProyectos,
    actualizarProyecto
} from "../../packages/contracts/src/proyecto.js"
import { object } from "zod";

type ProyectoGuardado = CrearProyecto & {
    id: string,
    creadoEn: string
}

@Injectable()
export class ProyectosService {

    private proyectos: ProyectoGuardado[] = []

    listar(q: ListarProyectos) {

        let datos = [...this.proyectos]
        if (q.buscar) {
            datos = datos.filter((p) =>
                p.nombre
                    .toLowerCase()
                    .includes(q.buscar!.toLowerCase())
            )
        }

        if (q.cursor) {
            const indice = datos.findIndex(
                (p) => p.id === q.cursor
            )
            if (indice >= 0) {
                datos = datos.slice(indice + 1)
            }
        }
        const pagina = datos.slice(0, q.limite)

        const siguiente =
            datos.length > q.limite
                ? pagina[pagina.length - 1]?.id ?? null
                : null
        
        return{
            datos: pagina,
            siguiente,
            total: this.proyectos.length
        }
    }

    crear(dto: CrearProyecto){

        const nuevo: ProyectoGuardado = {

            id: randomUUID(),
            creadoEn: new Date().toISOString(),
            ...dto
        }

        this.proyectos.push(nuevo)
        return nuevo
    }

    buscar(id: string) {
        return this.proyectos.find(
            (p) => p.id === id
        )
    }

    actualizar(
        id: string,
        dto: ActualizarProyecto
    ){
        const proyecto = this.buscar(id)
        if(!proyecto){
            return undefined
        }

        Object.assign(proyecto, dto)
        return proyecto
    }

    borrar(id: string){
        const indice = this.proyectos.findIndex(
            (p) => p.id === id
        )

        if(indice === -1){
            return false
        }

        this.proyectos.splice(indice, 1)
        return true
    }
}