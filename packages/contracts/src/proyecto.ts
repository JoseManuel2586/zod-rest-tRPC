import { z } from 'zod'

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

