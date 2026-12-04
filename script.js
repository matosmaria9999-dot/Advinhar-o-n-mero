let numeroSecreto = Math.floor(Math.random() * 10) + 1;

let saldo = 100;
let tentativas = 0;
let nomeJogador = "";

document.getElementById("formNome").addEventListener("submit", function(event) {
    event.preventDefault();

    nomeJogador = document.getElementById("nome").value.trim();

    if (nomeJogador.length < 2) {
        alert("Introduz um nome válido!");
        return;
    }

    alert("Bem-vindo, " + nomeJogador + "!");
});


function atualizarSaldo() {
    document.getElementById("saldo").textContent = saldo.toFixed(2);
}


document.getElementById("formCarregar").addEventListener("submit", function(event) {
    event.preventDefault();

    let valor = Number(document.getElementById("carregar").value);

    if (valor <= 0 || !Number.isFinite(valor)) {
        alert("Valor inválido!");
        return;
    }

    saldo += valor;

    atualizarSaldo();

    alert("Saldo carregado com sucesso!");
    document.getElementById("formCarregar").reset();
});


document.getElementById("formJogo").addEventListener("submit", function(event) {
    event.preventDefault();

    let numero = Number(document.getElementById("numero").value);
    let aposta = Number(document.getElementById("aposta").value);
    let usarDicas = document.getElementById("dicas").checked;

    let mensagem = document.getElementById("mensagem");

    // Validar os valores
    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        alert("Escolhe um número entre 1 e 10!");
        return;
    }

    if (!Number.isFinite(aposta) || aposta <= 0) {
        alert("A aposta tem de ser superior a zero!");
        return;
    }

    if (aposta > saldo) {
        alert("Não tens saldo suficiente!");
        return;
    }

 
    tentativas++;

    document.getElementById("tentativas").textContent = tentativas;

    let resultado = "";
    let variacao = 0;


    if (numero === numeroSecreto) {

        variacao = usarDicas ? aposta * 0.90 : aposta;

        saldo += variacao;

        resultado = "Acertou!";

        document.body.className = "acertou";

        mensagem.textContent = "Parabéns! Acertaste no número!";

        // Emitir cheque
        document.getElementById("nomeCheque").textContent = nomeJogador || "Jogador";
        document.getElementById("premioCheque").textContent = variacao.toFixed(2);

        document.getElementById("fimJogo").hidden = false;

        // Bloquear os campos
        document.getElementById("numero").disabled = true;
        document.getElementById("aposta").disabled = true;
        document.getElementById("dicas").disabled = true;
        document.getElementById("botaoApostar").disabled = true;

    } else {

        saldo -= aposta;

        variacao = -aposta;

        resultado = "Falhou!";

        document.body.className = "errou";

        if (usarDicas) {
            if (numeroSecreto > numero) {
                mensagem.textContent = "Erraste! O número secreto é maior.";
            } else {
                mensagem.textContent = "Erraste! O número secreto é menor.";
            }
        } else {
            mensagem.textContent = "Erraste! Tenta novamente.";
        }
    }


    atualizarSaldo();

    // Adicionar ao histórico
    let tabela = document.getElementById("historico");

    let linha = tabela.insertRow();

    linha.insertCell(0).textContent = tentativas;
    linha.insertCell(1).textContent = numero;
    linha.insertCell(2).textContent = aposta.toFixed(2) + " créditos";
    linha.insertCell(3).textContent = resultado;


    if (resultado === "Falhou!") {
        document.getElementById("formJogo").reset();
    }
});
