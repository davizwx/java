        let nome;

        let number1;

        let  number2;

        let operacoes;

        let resultado1;

        let resultado2;

        let resultado3;

        let resultado4;

        let resultado;
        
        nome = prompt("Qual é seu nome?");
        alert  ("Olá " + nome + ", Seja bem vindo" );

        //calculadora 
    number1 = Number(prompt("Digite um número"));
        operacoes = prompt("escolha uma operação (+,-,*,/)");
        number2 = Number(prompt("Digite outro número"));
        resultado1 = number1 + number2;
        resultado2 = number1 - number2;
        resultado3 = number1 * number2;
        resultado4 = number1 / number2;
        
if (operacoes == "+" || operacoes == "soma") {
    resultado = resultado1;
} 
if (operacoes == "-" || operacoes == "sub") {
    resultado = resultado2;
} 
if (operacoes == "*" || operacoes == "mult") {
    resultado = resultado3;
} 
if (operacoes == "/" || operacoes == "divisao") {
    resultado = resultado4;
} 

alert("O resultado é: " + resultado);
