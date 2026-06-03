
let salario = parseFloat(prompt("Ingrese el salario:"));

let porcentaje;

if (salario < 1500000) {
    porcentaje = 0.0;
} else if (salario <= 3000000) {
    porcentaje = 0.10;
} else {
    porcentaje = 0.20;
}
let impuesto = salario * porcentaje;
let salarioNeto = salario - impuesto;
console.log("--- Resumen de Nómina ---");
console.log(`Salario Bruto: $${salario.toLocaleString()}`);
console.log(`Impuesto (${porcentaje * 100}%): $${impuesto.toLocaleString()}`);
console.log(`Salario Neto: $${salarioNeto.toLocaleString()}`);