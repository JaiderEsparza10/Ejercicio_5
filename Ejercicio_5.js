import { mostrar_mensaje } from "./modulos/validar_numero.js";

let numero = prompt(`Ingrese un numero: `);
numero = parseInt(numero);
mostrar_mensaje(numero);