function contarLetras(texto) {
    let resultado = {};
    let textoMinusculas = texto.toLowerCase();
    
    for (let letra of textoMinusculas) {
        if (letra !== ' ') {
            resultado[letra] = (resultado[letra] || 0) + 1;
        }
    }
    
    return resultado;
}

console.log(contarLetras("banana")); 
console.log(contarLetras("Hola Mundo")); 

