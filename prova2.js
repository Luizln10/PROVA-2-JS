let idade = parseInt(prompt("Digite sua idade:"))
let statusUsuario = prompt("Digite seu status:")

let maiorIdade = idade >= 18 ? true : false

switch (statusUsuario.toLowerCase()) {
    case "registrado":
        alert("Usuário registrado!")
        break
    case "não registrado":
        alert("Por favor, complete o registro.")
        break
    default:
        alert("Status desconhecido.")
}

if (maiorIdade && statusUsuario.toLowerCase() === "registrado") {
    alert("Acesso completo concedido.")
} else if (!maiorIdade || statusUsuario.toLowerCase() !== "registrado") {
    alert("Acesso limitado.")
}
