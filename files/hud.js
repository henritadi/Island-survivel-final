function selecionarItem(numero) {

    const botoes = document.querySelectorAll(".atalhos button");

    botoes.forEach(function(botao) {
        botao.classList.remove("selecionado");
    });

    botoes[numero - 1].classList.add("selecionado");

    let mensagem = document.getElementById("mensagem");

    if (numero == 1) {
        mensagem.innerText = "Machado equipado.";
    }

    if (numero == 2) {
        mensagem.innerText = "Lança equipada.";
    }

    if (numero == 3) {
        mensagem.innerText = "Comida selecionada.";
    }

    if (numero == 4) {
        mensagem.innerText = "Água selecionada.";
    }
}

function abrirInventario() {
    document.getElementById("mensagem").innerText =
        "Abrindo inventário...";

    setTimeout(function() {
        window.location.href = "inventario.html";
    }, 400);
}