
function invertirMap(map) {
    let mapaInvertido = new Map();
    for (let [clave, valor] of map) {
        mapaInvertido.set(valor, clave);
    }
    return mapaInvertido;
}


let capitales = new Map([["Perú", "Lima"], ["Chile", "Santiago"]]);
console.log(invertirMap(capitales)); 

