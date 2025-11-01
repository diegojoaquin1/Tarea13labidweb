function gestionarEmpleados(empleados) {
    let resultado = new Map();
    
    empleados.forEach(empleado => {
        if (!resultado.has(empleado.area)) {
            resultado.set(empleado.area, {
                empleados: [],
                salarios: []
            });
        }
        
        let areaData = resultado.get(empleado.area);
        areaData.empleados.push(empleado.nombre);
        areaData.salarios.push(empleado.salario);
    });
    
    let resultadoFinal = {};
    for (let [area, data] of resultado) {
        let promedio = data.salarios.reduce((sum, salario) => sum + salario, 0) / data.salarios.length;
        resultadoFinal[area] = {
            empleados: data.empleados,
            promedio: promedio
        };
    }
    
    return resultadoFinal;
}

const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];

console.log(gestionarEmpleados(listaEmpleados));