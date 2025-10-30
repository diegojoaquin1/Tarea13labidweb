function reordenar(oracion){
    return oracion
        .split(` `)
        .map(palabra => palabra.toUpperCase())
        .sort();
}
console.log(reordenar("percy esta chambeando"));
