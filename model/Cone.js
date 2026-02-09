class Cone {
    constructor(raio, altura) {
        this.raio = raio
        this.altura = altura
    }

    calcularVolume() {
        return (Math.PI * this.raio * this.raio * this.altura) / 3
    }

    calcularGeratriz() {
        // Pitágoras: g² = r² + h²
        return Math.sqrt(Math.pow(this.raio, 2) + Math.pow(this.altura, 2))
    }
}

module.exports = Cone