function calcularPrecioTotal(listaCompras) {
    let productos = new Map([
        ['laptop', 3500],
        ['mouse', 100],
        ['teclado', 250],
        ['monitor', 720]
    ]);
    
    return listaCompras.reduce((total, producto) => {
        return total + (productos.get(producto) || 0);
    }, 0);
}

console.log(calcularPrecioTotal(['laptop', 'mouse', 'teclado'])); 

