//Declarando variables
//let-variables
let nombre;
nombre="Kevin";

let edad= 20;

//const-constantes
const carrera= "Desarrollo de Software";

//Template o interpolación de cadenas
console.log(`Mi nombre es ${nombre}, tengo ${edad} años y estudio ${carrera}`);

document.writeln(`Mi nombre es ${nombre}, tengo ${edad} años y estudio ${carrera}`);

//alert(`Mi nombre es ${nombre}, tengo ${edad} años y estudio ${carrera}`);

//Calcular elpromedio de un alumno y mostar el nombre, el promedio y si aprovo o no

let alumno= prompt("Ingresa tu nombre: ");
let taller = parseFloat(prompt("Ingrese la calificación del taller: "))
let evaluacion= parseFloat(prompt("Ingrese la calificación del evaluación: "))
let proyecto = parseFloat(prompt("Ingrese la calificación del taller: "))

let promedio = (taller+evaluacion+proyecto)/3;

if(promedio>7){alert(`Tu promedio es: ${promedio.toFixed(2)}, por lo tanto APRUEBAS`)} else {alert(`Tu promedio es: ${promedio.toFixed(2)}, por lo tanto REPRUEBA`)}


