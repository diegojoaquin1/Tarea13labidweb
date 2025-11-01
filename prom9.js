function contarPalabras(texto) {
    let palabras = texto.toLowerCase().split(' ');
    let contador = new Map();
    
    palabras.forEach(palabra => {
        contador.set(palabra, (contador.get(palabra) || 0) + 1);
    });
    
    return contador;
}


console.log(contarPalabras("sol luna sol sol estrella luna"));


