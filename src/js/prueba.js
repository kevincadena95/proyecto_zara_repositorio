import '../css/style.css'; 
import 'flowbite'; 

//SELECCIONAR LAS ETIQUETAS CON ID BTN-GUARDAR E IMPRIMIR-DATOS
const botonGuardar = document.getElementById("btn-guardar")
const divDatos = document.getElementById("imprimir-datos")

//FUNCIÓN FLECHA PARA CALCULAR EL PROMEDIO
const calcularPromedio = ( ) => {
    let nombre = document.getElementById("nombre").value;
    let taller = document.getElementById("taller").value;
    let evaluacion = document.getElementById("evaluacion").value;
    let proyecto = document.getElementById("proyecto").value;

    let promedio = (taller + evaluacion + proyecto)/3;

    divDatos.innerHTML= `<p>El alumno ${nombre} tiene un promedio de ${promedio}</p>`;
}
//botonGuardar.click=calcularPromedio ---Metodo para manejar solo un evento

botonGuardar.addEventListener('click', calcularPromedio); //--manejador de multiples eventos
