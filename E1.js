import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let nombres = [];
let edades = [];
let departamentos = [];
let salarios = [];

rl.question('Ingrese el nombre: ', (nombre) => {
    nombres.push(nombre);
    rl.question('Ingrese la edad: ', (edad) => {
        edades.push(Number(edad));
        rl.question('Ingrese el departamento: ', (depto) => {
            departamentos.push(depto);
            rl.question('Ingrese el salario: ', (salario) => {
                salarios.push(Number(salario));
                console.log('Empleado: ' + nombres[0] + ', Edad: ' + edades[0] + ', Depto: ' + departamentos[0] + ', Salario: $' + salarios[0]);
                rl.close();
            });
        });
    });
});