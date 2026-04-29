

// Questão 01
let pares = [];
let impares = [];

for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt("Digite um número: "));
    if (num % 2 === 0) {
        pares.push(num);
    } else {
        impares.push(num);
    }
}
console.log("Pares:" + pares);
console.log("Ímpares: " + impares);


// Questão 02
let fila = ["Levi", "Júlia", "Ph"];
fila.push("Patricia");

console.log("Fila atualizada: " + fila);


// Questão 03
let filaAtendimento = ["Levi", "Júlia", "PH"];
let removido = filaAtendimento.pop(); 

console.log("Cliente removido: " + removido);
console.log("Fila restante: " + filaAtendimento);
