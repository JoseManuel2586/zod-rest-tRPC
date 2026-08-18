import {
    ArgumentMetadata,
    BadRequestException,
    Injectable,
    PipeTransform
} from "@nestjs/common"

import { z } from "zod"

@Injectable()
export class ZodPipe implements PipeTransform {

    constructor(private readonly schema: z.ZodType) { }
    transform(value: unknown, metada: ArgumentMetadata) {
        const resultado = this.schema.safeParse(value)

        if (!resultado.success) {
            throw new BadRequestException({
                error: "Datos inválidos",
                detalles: resultado.error.issues
            })
        }
        return resultado.data
    }
}