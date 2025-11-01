let auto = {
    marca: 'Toyota',
    modelo: 'Corolla',
    año: 2023,
    detalles: function() {
        return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`;
    }
};


console.log(auto.detalles()); 


