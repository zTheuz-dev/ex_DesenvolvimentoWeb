/*
=================================================
Exercício 4 - Sistema de Controle Financeiro
=================================================
Objetivo:
- Converter valores para número;
- Ignorar valores inválidos;
- Somar os gastos válidos;
- Exibir o total;
- Informar se ultrapassou R$ 2.000;
- Utilizar uma função para realizar o cálculo.
=================================================
*/

// Função responsável por calcular os gastos
function calcularTotal(gastos) {

    let total = 0;

    for (let i = 0; i < gastos.length; i++) {

        const valor = Number(gastos[i]);

        // Ignora valores inválidos
        if (isNaN(valor)) {
            continue;
        }

        total += valor;
    }

    return total;
}

// Função principal
function controleFinanceiro(gastos) {

    const total = calcularTotal(gastos);

    console.log(`Total: R$ ${total.toFixed(2)}`);

    if (total > 2000) {
        console.log("Limite ultrapassado");
    } else {
        console.log("Gastos dentro do limite");
    }

}

/* ==================================================
   ENTRADA DO EXERCÍCIO
================================================== */

const gastos = [
    "500",
    "350.50",
    "1000"
];

/*

// Segunda entrada

const gastos = [
    "800",
    "900",
    "700"
];

*/

// Executa o sistema
controleFinanceiro(gastos);