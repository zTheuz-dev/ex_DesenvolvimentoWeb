/*
=================================================
Exercício 5 - Sistema Completo de Eventos
=================================================
Objetivo:
- Criar um objeto de evento;
- Exibir os dados do evento;
- Formatar a data no padrão brasileiro;
- Informar a quantidade de participantes;
- Verificar se existe pelo menos um participante;
- Exibir propriedades e valores;
- Verificar se a propriedade "local" existe;
- Exibir o tipo de cada informação.
=================================================
*/

// Função para exibir os dados do evento
function exibirEvento(evento) {

    console.log(`Evento: ${evento.nome}`);
    console.log(`Local: ${evento.local}`);
    console.log(`Data: ${evento.data.toLocaleDateString("pt-BR")}`);

    console.log();

    console.log(`Participantes: ${evento.participantes.length}`);

    if (evento.participantes.length > 0) {
        console.log("Participantes cadastrados.");
    } else {
        console.log("Nenhum participante cadastrado.");
    }

    console.log();

    console.log(`Local cadastrado: ${"local" in evento}`);

    console.log();

    console.log("Propriedades do objeto:");
    console.log(Object.keys(evento));

    console.log();

    console.log("Propriedades e valores:");

    for (const propriedade in evento) {
        console.log(`${propriedade}: ${evento[propriedade]}`);
    }

    console.log();

    console.log("Tipos das informações:");

    for (const propriedade in evento) {
        console.log(`${propriedade}: ${typeof evento[propriedade]}`);
    }
}

// =================================================
// ENTRADA DO EXERCÍCIO
// =================================================

const evento = {
    nome: "Semana da Tecnologia",
    local: "Auditório",
    data: new Date("2026-08-20"),
    participantes: ["Ana", "Carlos", "Marcos"]
};

/*

// Segunda entrada

const evento = {
    nome: "Workshop Angular",
    local: "Laboratório 5",
    data: new Date("2026-09-10"),
    participantes: []
};

*/

// Executa o sistema
exibirEvento(evento);