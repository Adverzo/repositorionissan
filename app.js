import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import express from "express";
import { test } from "./backend/controllers/empleados.controller.js";

dotenv.config();
mongoose.connect(process.env.urlBD)
.then(()=>{
    console.log("Funciona la base de datos")
})
.catch((error)=>{
    console.error("Algo fallo en la base de datos", error)
})

const app = express();
app.use(cors())

app.listen(4000,()=>{
    console.log("escuchando al servidor")
})
