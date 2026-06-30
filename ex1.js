/*
=================================================
Exercício 1 - Sistema de Cadastro de Produtos
=================================================
Objetivo:
- Criar um objeto de produto;
- Converter o preço para número;
- Validar o preço;
- Exibir os dados do produto;
- Verificar o estoque;
- Mostrar propriedades, valores e tipos.
=================================================
*/

// Função para exibir os dados do produto
function exibirProduto(produto) {
    console.log(`Produto: ${produto.nome}`);
    console.log(`Categoria: ${produto.categoria}`);
    console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
}

// Função principal
function cadastrarProduto(produto) {

    // Converte o preço para número
    produto.preco = Number(produto.preco);

    // Valida o preço
    if (isNaN(produto.preco)) {
        console.log("Preço inválido!");
        return;
    }

    console.log("========== DADOS DO PRODUTO ==========\n");

    exibirProduto(produto);

    console.log();

    // Verifica o estoque
    if (produto.estoque < 10) {
        console.log("Estoque baixo");
    } else {
        console.log("Estoque adequado");
    }

    console.log("\nPropriedades do objeto:");
    console.log(Object.keys(produto));

    console.log("\nPropriedades e valores:");

    for (const propriedade in produto) {
        console.log(`${propriedade}: ${produto[propriedade]}`);
    }

    console.log("\nTipo de cada informação:");

    for (const propriedade in produto) {
        console.log(`${propriedade}: ${typeof produto[propriedade]}`);
    }
}

/* ==================================================
   ENTRADA DO EXERCÍCIO
   Basta alterar os valores abaixo para testar.
================================================== */

const produto = {
    nome: "Monitor",
    categoria: "Informática",
    preco: "899.90",
    estoque: 5
};

// Executa o sistema
cadastrarProduto(produto);