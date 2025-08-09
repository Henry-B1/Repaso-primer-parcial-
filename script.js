function gasolinera() {
    let litros = parseFloat(prompt("Ingrese la cantidad de litros:"));
    let clave = prompt("Ingrese la clave de gasolina (1, 2 o 3):");
    let precio;

    switch (clave) {
        case "1": precio = 25; break;
        case "2": precio = 21; break;
        case "3": precio = 19; break;
        default: alert("Clave no válida"); return;
    }

    let total = litros * precio;
    alert(`Total a pagar: Q${total.toFixed(2)}`);
}

function mesEnPalabras() {
    let mes = parseInt(prompt("Ingrese el mes (1-12):"));
    let anio = parseInt(prompt("Ingrese el año:"));
    let nombreMeses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    let diasPorMes = [31, (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (mes >= 1 && mes <= 12) {
        alert(`${nombreMeses[mes - 1]} tiene ${diasPorMes[mes - 1]} días`);
    } else {
        alert("Mes inválido");
    }
}

function votaciones() {
    let contadores = {
        Huehuetenango: { total: 0, mayores: 0, menores: 0, edades: [] },
        Quetzaltenango: { total: 0, mayores: 0, menores: 0, edades: [] },
        Guatemala: { total: 0, mayores: 0, menores: 0, edades: [] }
    };

    while (true) {
        let depto = prompt("Ingrese departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR):").toUpperCase();
        if (depto === "SALIR") break;
        if (!["HUEHUETENANGO", "QUETZALTENANGO", "GUATEMALA"].includes(depto)) {
            alert("Departamento inválido");
            continue;
        }

        let edad = parseInt(prompt("Ingrese la edad:"));
        contadores[capitalize(depto)].total++;
        contadores[capitalize(depto)].edades.push(edad);

        if (edad >= 18) {
            contadores[capitalize(depto)].mayores++;
            alert("Puede votar");
        } else {
            contadores[capitalize(depto)].menores++;
            alert("No puede votar");
        }
    }

    let resumen = "";
    for (let depto in contadores) {
        let datos = contadores[depto];
        let promedio = datos.edades.length ? (datos.edades.reduce((a,b)=>a+b) / datos.edades.length).toFixed(2) : 0;
        resumen += `${depto}: ${datos.total} total, ${datos.mayores} mayores, ${datos.menores} menores, Promedio edad: ${promedio}\n`;
    }
    alert(resumen);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function calcularIMC() {
    let peso = parseFloat(prompt("Ingrese su peso en kg:"));
    let altura = parseFloat(prompt("Ingrese su altura en metros:"));
    let imc = peso / (altura * altura);
    let estado = "";

    if (imc < 18.5) estado = "Bajo peso";
    else if (imc < 24.9) estado = "Normal";
    else if (imc < 29.9) estado = "Sobrepeso";
    else estado = "Obesidad";

    alert(`Su IMC es ${imc.toFixed(2)} - ${estado}`);
}

function notasCursos() {
    let contadores = { "0-40": {count:0, sum:0}, "41-70": {count:0, sum:0}, "71-100": {count:0, sum:0} };

    for (let i = 1; i <= 15; i++) {
        let curso = prompt(`Ingrese el nombre del curso ${i}:`);
        let nota = parseFloat(prompt(`Ingrese la nota de ${curso}:`));

        if (nota <= 40) { contadores["0-40"].count++; contadores["0-40"].sum += nota; }
        else if (nota <= 70) { contadores["41-70"].count++; contadores["41-70"].sum += nota; }
        else { contadores["71-100"].count++; contadores["71-100"].sum += nota; }
    }

    let totalNotas = contadores["0-40"].count + contadores["41-70"].count + contadores["71-100"].count;
    let sumaTotal = contadores["0-40"].sum + contadores["41-70"].sum + contadores["71-100"].sum;
    let promedio71_100 = contadores["71-100"].count ? contadores["71-100"].sum / contadores["71-100"].count : 0;
    let promedioTotal = totalNotas ? sumaTotal / totalNotas : 0;

    alert(`
0-40: ${contadores["0-40"].count} notas, suma ${contadores["0-40"].sum}
41-70: ${contadores["41-70"].count} notas, suma ${contadores["41-70"].sum}
71-100: ${contadores["71-100"].count} notas, suma ${contadores["71-100"].sum}
Total notas: ${totalNotas}
Suma total: ${sumaTotal}
Promedio 71-100: ${promedio71_100.toFixed(2)}
Promedio total: ${promedioTotal.toFixed(2)}
    `);
}

function vectorMarcas() {
    let marcas = ["Toyota", "Honda", "Nissan", "Mazda", "Ford", "Chevrolet", "Hyundai", "Kia", "BMW", "Mercedes"];

    let salida = "Recorrido con for in:\n";
    for (let i in marcas) salida += `${i}: ${marcas[i]}\n`;

    salida += "\nRecorrido con for of:\n";
    for (let marca of marcas) salida += `${marca}\n`;

    salida += "\nRecorrido con for tradicional:\n";
    for (let i = 0; i < marcas.length; i++) salida += `${marcas[i]}\n`;

    salida += "\nRecorrido descendente:\n";
    for (let i = marcas.length - 1; i >= 0; i--) salida += `${marcas[i]}\n`;

    alert(salida);
}
