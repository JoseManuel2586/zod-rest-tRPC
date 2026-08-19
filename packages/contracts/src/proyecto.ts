import { object, z } from 'zod'

//Post
export const crearProyecto = z.object({
    nombre: z.string().trim().min(3).max(80),
    descripcion: z.string().max(500).optional(),
    presupuesto: z.number().int().nonnegative(),
    privado: z.boolean().default(false),
})

export type CrearProyecto =
    z.infer<typeof crearProyecto>

export const proyecto = crearProyecto.extend({
    id: z.uuid(),
    creadoEn: z.iso.datetime(),
})

//Patch
export const actualizarProyecto = crearProyecto
    .extend({
        privado: z.boolean()
    })
    .partial()
    .refine(
        (datos) => Object.keys(datos).length > 0,
        {
            message: "Debe enviar al menos un campo para actualizar"
        }
    )

export type ActualizarProyecto = 
    z.infer<typeof actualizarProyecto>

//Get
export const listarProyectos = z.object({
    limite: z.coerce
        .number()
        .int()
        .min(1)
        .max(100)
        .default(10),
    
    cursor: z.uuid().optional(),

    buscar: z.string()
        .trim()
        .min(1)
        .optional()
})

export type ListarProyectos = 
    z.infer<typeof listarProyectos>

export const proyectosPagina = z.object({
    datos: z.array(proyecto),
    siguiente: z.uuid().nullable(),
    total: z.number().int().nonnegative()
})

export type proyectosPagina = 
    z.infer<typeof proyectosPagina>