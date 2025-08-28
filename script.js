// DESAFIO 1

console.log("-------------------- DESAFIO 1 -------------------");

// CRIANDO LISTA

let lista = ["Computador", "Telefone", "Mouse", "Teclado"];
console.log(`Quantidade de itens na lista: ${lista.length}`);

// RETIRANDO MOUSE DA LISTA

let removeMouse = lista.map((mouse) => {
    if (mouse === "Mouse") {
        let posicaoMouse = lista.indexOf(mouse);
        lista.splice(posicaoMouse, 1);
        console.log(`Item removido: ${mouse}`);
    }
});

// BUSCANDO POR COMPUTADOR

let buscaComputador = lista.find((computador) => {
    return computador === "Computador";
});

if (buscaComputador) {
    console.log("Produto Encontrado " + buscaComputador);
} else {
    console.log("Produto Não Encontrado");
}

// REMOVENDO SEGUNDO ITEM DA LISTA

let removeSegundoItem = lista.splice(1, 1);
console.log(`Item removido: ${removeSegundoItem}`);

// DESAFIO 2

console.log("-------------------- DESAFIO 2 -------------------");

let numeros = [1, 3, 5, 7, 0, 9];

// ORDENANDO A LISTA
console.log(numeros.sort());

// REMOVENDO O PRIMEIRO NUMERO DA LISTA

numeros.shift();
console.log(numeros);

// INVERTENDO A LISTA

console.log(numeros.reverse());

// DESAFIO 3

console.log("-------------------- DESAFIO 3 -------------------");

// CRIANDO STRING COM A DATA DE HOJE

let dataHoje = "28/08/2025";

let partesData = dataHoje.split("/");

let dia = partesData[0];
let mes = partesData[1];
let ano = partesData[2];

console.log(`Dia: ${dia}, Mês: ${mes}, Ano: ${ano}`);
