import "reflect-metadata"
import { NestFactory } from "@nestjs/core"
import { VersioningType } from "@nestjs/common"
import { AppModule } from "./app.module.js"
import { ProblemaFilter } from "./common/problema.filter.js"
import * as trpcExpress from "@trpc/server/adapters/express"
import { appRouter } from "./trpc/app.router.js"
import { ProyectosService } from "./rest/proyectos.service.js"
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger"


async function bootstrap() {
    const app = await NestFactory.create(AppModule)

    const proyectosService = app.get(ProyectosService)

    app.use(
        "/trpc",
        trpcExpress.createExpressMiddleware({
            router: appRouter,
            createContext: () => ({
                proyectos: proyectosService
            })
        })
    )

    app.useGlobalFilters(new ProblemaFilter())
    app.setGlobalPrefix("api")
    app.enableVersioning({
        type: VersioningType.URI,
        defaultVersion: "1",
    })
    const swaggerConfig = new DocumentBuilder()
        .setTitle("API de Proyectos")
        .setDescription("API REST para la gestión de proyectos")
        .setVersion("1.0")
        .build()
    const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig)
    SwaggerModule.setup("docs", app, swaggerDocument)
    const httpAdapter = app.getHttpAdapter()

    httpAdapter.get("/openapi.json", (req: any, res: any) =>{
        res.json(swaggerDocument)
    })
    
    await app.listen(3000)

    console.log("Servidor NestJS ejecutándose en http://localhost:3000")
}

bootstrap()

