import { ModeloEmpleados } from "../models/empleados.model.js";
import { ModeloDesempleados } from "../models/empleados.model.js";

ModeloEmpleados.create({
    name: "Panchito",
    edad: 23,
    sueldo: 24000
},
{
    name: "Rosita",
    edad: 45,
    sueldo: 70000
})

export const test = ()=>{
    console.log("Funcion para llamar al controlador desde app.js")

}

ModeloDesempleados.create({
    name: "Pedro",
    edad:55,
    sueldo: 3000
})