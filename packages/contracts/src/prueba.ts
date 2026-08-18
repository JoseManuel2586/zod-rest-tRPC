import { crearProyecto } from "./proyecto.js"

// const proyectoValido = {
//     nombre: "Sistema de inventario",
//     descripcion: "Proyecto para administrar productos",
//     presupuesto: 5000,
//     privado: true
// }

const proyectoValido = {
    nombre: "AB",
    descripcion: "Proyecto incorrecto",
    presupuesto: -500,
    privado: "si"
}

const resultado = crearProyecto.safeParse(proyectoValido);

console.log(resultado)