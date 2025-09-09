// Todos os registros do console serão exibidos somente depois de fechar o Gerenciador de Nomes.

const listaNomes = [];
let escolhaUsuario;

function adicionarNome (novoNome) {
    listaNomes.push(novoNome);
    
    return listaNomes;
}

function filtrarNomes (inicial) {
    const listaNomesFiltrada = listaNomes.filter((nome) => {
        return nome.toLowerCase().startsWith(inicial.toLowerCase());
    });

    return listaNomesFiltrada;
}

function encontrarNome (nomeProcurado) {
    const procura = listaNomes.find((nome) => {
        return nome.toLowerCase() === nomeProcurado.toLowerCase();
    });

    return procura;
}

function transformarListaNomesMaiusculo () {
    const listaNomesMaiusculo = listaNomes.map((nome) => {
        return nome.toUpperCase();
    });

    return listaNomesMaiusculo;
}

function verificarListaNomes () {
    const verificacao = listaNomes.every((nome) => {
        return nome.length > 3;
    });

    return verificacao;
}

do {
    escolhaUsuario = Number(prompt(`Boas Vindas ao Gerenciador de Nomes!
    O que deseja fazer?
    Digite "1" para adicionar um nome.
    Digite "2" para filtrar nomes através de uma inicial.
    Digite "3" para procurar um nome específico.
    Digite "4" para criar uma nova lista reescrevendo os nomes registrados em CAPSLOCK.
    Digite "5" para verificar se todos os nomes registrados têm mais de três caracteres.
    Digite qualquer outra coisa para fechar.`));

    console.log(`Boas Vindas ao Gerenciador de Nomes!
    O que deseja fazer?
    Digite "1" para adicionar um nome.
    Digite "2" para filtrar nomes através de uma inicial.
    Digite "3" para procurar um nome específico.
    Digite "4" para criar uma nova lista reescrevendo em CAPSLOCK (letras maiúsculas) os nomes registrados.
    Digite "5" para verificar se todos os nomes registrados têm mais de três caracteres.
    Digite qualquer outra coisa para fechar.`);

    switch (escolhaUsuario) {
        case 1:
            const novoNome = prompt("Digite o nome que deseja adicionar.");
            console.log("Digite o nome que deseja adicionar.");

            const listaNomesString = adicionarNome(novoNome).join(`
            `);

            alert(`${novoNome} adicionado à lista.`);
            console.log(`${novoNome} adicionado à lista.`);
            
            alert(`Exibindo lista completa:
            ${listaNomesString}`);
            console.log((`Exibindo lista completa:
            ${listaNomesString}`));
            break;
        
        case 2:
            if (listaNomes.length > 0) {
                let inicial = prompt("Digite a letra inicial através da qual deseja filtrar a lista.");
                console.log("Digite a letra inicial através da qual deseja filtrar a lista.");

                while ((inicial.length > 1) || inicial.length < 1 ) {
                    inicial = prompt("Por favor, digite apenas 1 letra como inicial.");
                    console.log("Por favor, digite apenas 1 letra como inicial.");
                }

                const listaNomesFiltradaString = filtrarNomes(inicial).join(`
                    `);
                if (filtrarNomes(inicial).length > 0) {
                    alert(`Exibinto todos os nomes da lista que começam com ${inicial}:
                    ${listaNomesFiltradaString}`);
                    console.log(`Exibinto todos os nomes da lista que começam com ${inicial}:
                    ${listaNomesFiltradaString}`);
                } else {
                    alert(`Nenhum nome começando com ${inicial} foi encontrado.`);
                    console.log(`Nenhum nome começando com ${inicial} foi encontrado.`);
                }
            } else {
                alert("A lista de nomes ainda está vazia.");
                console.log("A lista de nomes ainda está vazia.");
            }
            break;

        case 3:
            if (listaNomes.length > 0) {
                const nomeProcurado = prompt("Digite o nome que procura na lista.");
                console.log("Digite o nome que procura na lista.");

                if (encontrarNome(nomeProcurado) != undefined) {
                    alert(`${nomeProcurado} foi encontrado na lista.`);
                    console.log(`${nomeProcurado} foi encontrado na lista.`);
                } else {
                    alert(`${nomeProcurado} não foi encontrado na lista.`);
                    console.log(`${nomeProcurado} não foi encontrado na lista.`);
                }
            } else {
                alert("A lista de nomes ainda está vazia.");
                console.log("A lista de nomes ainda está vazia.");
            }
            break;

        case 4:
            if (listaNomes.length > 0) {
                const listaNomesMaiusculoString = transformarListaNomesMaiusculo().join(`
                    `);
                
                alert(`Exibindo nova lista, reescrevendo em CAPSLOCK (letras maiúsculas) os nomes registrados:
                    ${listaNomesMaiusculoString}`);
                console.log(`Exibindo nova lista, reescrito em CAPSLOCK (letras maiúsculas) os nomes registrados:
                    ${listaNomesMaiusculoString}`);
            } else {
                alert("A lista de nomes ainda está vazia.");
                console.log("A lista de nomes ainda está vazia.");
            }
            break;

        case 5:
            if (listaNomes.length > 0) {
                alert(`Todos os nomes da lista têm mais de três caractéres? ${verificarListaNomes()}`);
            } else {
                alert("A lista de nomes ainda está vazia.");
                console.log("A lista de nomes ainda está vazia.");
            }
            break;
    }
} while ((escolhaUsuario === 1) || (escolhaUsuario === 2) || (escolhaUsuario === 3) || (escolhaUsuario === 4) || (escolhaUsuario === 5));

const listaNomesString = listaNomes.join(`
        `);
if (listaNomes.length > 0) {
    alert(`Exibindo lista completa:
        ${listaNomesString}`);
    console.log(`Exibindo lista completa:
        ${listaNomesString}`);
}

alert("Fechando Gerenciador de Nomes.");
console.log("Fechando Gerenciador de Nomes.");