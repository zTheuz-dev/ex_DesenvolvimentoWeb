/*
=================================================
Exercício 2 - Sistema de Matrícula Acadêmica
=================================================
Objetivo:
- Exibir as disciplinas;
- Informar a quantidade;
- Verificar se o aluno cursa JavaScript;
- Adicionar uma disciplina;
- Percorrer o array utilizando for;
- Ignorar disciplinas vazias;
- Encerrar ao encontrar TCC.
=================================================
*/

// Função principal
function sistemaMatricula(disciplinas) {

    console.log("========== DISCIPLINAS ==========\n");

    // Exibe todas as disciplinas
    for (let i = 0; i < disciplinas.length; i++) {
        console.log(disciplinas[i]);
    }

    console.log(`\nTotal: ${disciplinas.length}`);

    // Verifica se cursa JavaScript
    if (disciplinas.includes("JavaScript")) {
        console.log("\nAluno cursa JavaScript");
    } else {
        console.log("\nAluno não cursa JavaScript");
    }

    // Adiciona uma nova disciplina
    disciplinas.push("Engenharia de Software");

    console.log("\nDisciplina adicionada: Engenharia de Software");

    console.log("\n========== PERCORRENDO O ARRAY ==========\n");

    // Percorre utilizando for
    for (let i = 0; i < disciplinas.length; i++) {

        // Ignora posições vazias
        if (disciplinas[i] === "") {
            continue;
        }

        console.log(disciplinas[i]);

        // Interrompe caso encontre TCC
        if (disciplinas[i] === "TCC") {
            console.log("\nLaço interrompido");
            break;
        }
    }
}

/* ==================================================
   ENTRADA DO EXERCÍCIO
   Basta alterar o array abaixo para testar.
================================================== */

const disciplinas = [
    "HTML",
    "CSS",
    "JavaScript"
];

/*

// Segunda entrada do enunciado

const disciplinas = [
    "Banco de Dados",
    "",
    "TCC",
    "Redes"
];

*/

// Executa o sistema
sistemaMatricula(disciplinas);