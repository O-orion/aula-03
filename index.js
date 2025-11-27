// Variaveis - const e let



let info = "Boa, noite, testando"
const boolean =  false




// toUpperCase, toLowerCase, Trim, includes, replace
// console.log(nome.toUpperCase())
// console.log(nome.toLowerCase())
console.log("")
// console.log(nome)
console.log(info.trim())

console.log(info.includes("Boa"))

// Template String
console.log("Message:\n " + info)
console.log(`Message: ${info}`)

// Slice e Split
// console.log(info.slice(-6,-1))
// console.log(info.split("."))

// Arrays e Object
const usuarios = ["Marcos", "Adria", "Marcio", "ándre"];

//usuarios.push("Fabio")
//console.log(usuarios)
//usuarios.pop()
//console.log(usuarios)

const indexUser = usuarios.findIndex(item => item == "Adria")
//console.log(usuarios[indexUser])
//console.log(indexUser)
console.log(usuarios)
usuarios.splice(indexUser, 1)
console.log(usuarios)

// Spread Operator e Destructuring

const user = { nome: "Joaquim", idade: 38, data: '01/02/1258' }
const usuarios2 = [...usuarios, "Lucas", "Akira"]
console.log(usuarios2)

console.log(user)
console.log(user.nome)

let { nome ,idade } = user
console.log(`meu nome é: ${nome}, idade: ${idade} `)

// Funções e Arrow Functions
function minhaFuncao(nome, idade=50, ativo=false) {
    console.log('Minha Função')
}

const funcaoAnonima = (nome, idade=50, ativo=false) => {
    console.log("Função anonima")
}

minhaFuncao()
funcaoAnonima()

// Map, Filter e Reduce

salarios = [5000, 3000, 6000, 13000]

console.log(salarios.map( (salario) => salario * 2 ))

console.log(salarios.filter( (salario) => salario > 5000  ))

folhaSalarial = salarios.reduce((acc, salario) => acc + salario, 0)