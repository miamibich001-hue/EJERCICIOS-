let anio = parseInt(prompt("Ingrese el año:"));
if (anio % 4 === 0) {
    if (anio % 100 === 0) {
        if (anio % 400 === 0) {
            console.log("Es bisiesto");
        } else {
            console.log("No es bisiesto");
        }
    } else {
        console.log("Es bisiesto");
    }
} else {
    console.log("No es bisiesto");
}