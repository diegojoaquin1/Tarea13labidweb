function combinarCatalogos(tiendaA, tiendaB) {
    let catalogoCombinado = {};
    
    for (let producto in tiendaA) {
        catalogoCombinado[producto] = parseFloat(tiendaA[producto].toFixed(2));
    }
    
    for (let producto in tiendaB) {
        let precioB = parseFloat(tiendaB[producto].toFixed(2));
        if (catalogoCombinado[producto]) {
            catalogoCombinado[producto] = Math.min(catalogoCombinado[producto], precioB);
        } else {
            catalogoCombinado[producto] = precioB;
        }
    }
    
    return catalogoCombinado;
}

let tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
let tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };
console.log(combinarCatalogos(tiendaA, tiendaB));

