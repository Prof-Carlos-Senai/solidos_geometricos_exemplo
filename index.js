const Cilindro = require('./model/Cilindro')
const Cone = require('./model/Cone')

// Instanciando um Cilindro (Raio: 5, Altura: 10)
const meuCilindro = new Cilindro(5, 10)

// Instanciando um Cone (Raio: 3, Altura: 4)
const meuCone = new Cone(3, 4)

console.log("--- Resultados: Cilindro ---")
console.log(`Volume: ${meuCilindro.calcularVolume().toFixed(2)} m³`)
console.log(`Área Total: ${meuCilindro.calcularAreaTotal().toFixed(2)} m²`)

console.log("\n--- Resultados: Cone ---")
console.log(`Volume: ${meuCone.calcularVolume().toFixed(2)} m³`)
console.log(`Geratriz: ${meuCone.calcularGeratriz().toFixed(2)} m`)