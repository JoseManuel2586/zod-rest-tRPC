import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class ProblemaFilter implements ExceptionFilter {

    catch(exception: unknown, host: ArgumentsHost) {

        const ctx = host.switchToHttp()
        const response = ctx.getResponse()
        const request = ctx.getRequest()

        let status = HttpStatus.INTERNAL_SERVER_ERROR
        let detail = "Error interno"
        let errors: unknown = undefined

        if (exception instanceof HttpException) {

            status = exception.getStatus()

            const respuesta = exception.getResponse()

            if (typeof respuesta === "string") {
                detail = respuesta
            }
            if (typeof respuesta === "object" && respuesta !== null) {

                const datos = respuesta as Record<string, unknown>

                if (typeof datos.message === "string") {
                    detail = datos.message
                }
                if (datos.error === "Datos inválidos") {
                    detail = "Datos inválidos"
                    errors = datos.detalles
                }
            }
        }

        response.status(status).json({
            type: `https://api.proyecto.gt/errores/${status}`,
            title: this.titulo(status),
            status,
            detail,
            instance: request.url,
            ...(errors ? { errors } : {})
        })
    }
    private titulo(status: number) {
        switch (status) {
            case 400:
                return "Bad Request"
            case 404:
                return "Not Found"
            case 409:
                return "Conflict"
            default:
                return "Internal Server Error"
        }
    }
}