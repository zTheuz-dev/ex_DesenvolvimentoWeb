/*
=================================================
Exercício 3 - Sistema de Biblioteca
=================================================
Objetivo:
- Transformar uma string em array;
- Exibir os autores;
- Verificar se um autor existe;
- Criar uma função para exibir livro e autor;
- Exibir novamente a lista utilizando join().
=================================================
*/

// Função para exibir o título e o autor do livro
function exibirLivro(titulo, autor) {
    return `Livro: "${titulo}" | Autor: ${autor}`;
}

// Função principal
function sistemaBiblioteca(listaAutores) {

    // Converte a string em um array
    const autores = listaAutores.split(",");

    console.log("Autores cadastrados:");

    // Exibe cada autor
    for (let i = 0; i < autores.length; i++) {
        console.log(autores[i]);
    }

    console.log();

    // Autor que será pesquisado
    const autorProcurado = "Machado de Assis";

    if (autores.includes(autorProcurado)) {
        console.log("Autor encontrado");
    } else {
        console.log("Autor não encontrado");
    }

    console.log();

    // Exibe um exemplo de livro
    console.log(exibirLivro("Dom Casmurro", "Machado de Assis"));

    console.log();

    // Exibe novamente a lista utilizando join()
    console.log("Lista de autores:");
    console.log(autores.join(", "));
}

/* ==================================================
   ENTRADA DO EXERCÍCIO
================================================== */

const autores =
"Machado de Assis,Clarice Lispector,Monteiro Lobato";

/*

// Segunda entrada

const autores =
"J. K. Rowling,J. R. R. Tolkien";

*/

// Executa o sistema
sistemaBiblioteca(autores);