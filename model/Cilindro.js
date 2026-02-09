class Cilindro {
    constructor(raio, altura) {
        this.raio = raio
        this.altura = altura
    }

    calcularVolume() {
        return Math.PI * this.raio * this.raio * this.altura
    }

    calcularAreaTotal() {
        // 2 * π * r * (h + r)
        return 2 * Math.PI * this.raio * (this.altura + this.raio)
    }
}

module.exports = Cilindro