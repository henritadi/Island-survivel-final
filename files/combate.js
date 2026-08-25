let vidaInimigo = 100;
let vidaJogador = 100;

function atualizarTela() {

    document.getElementById("vidaInimigo").style.width =
        vidaInimigo + "%";

    document.getElementById("vidaJogador").innerText =
        vidaJogador;
}


function atacar() {

    if (vidaInimigo <= 0) {
        return;
    }

    vidaInimigo -= 20;

    if (vidaInimigo < 0) {
        vidaInimigo = 0;
    }

    document.getElementById("mensagem").innerText =
        "Você atacou o infectado!";

    if (vidaInimigo == 0) {

        document.getElementById("mensagem").innerText =
            "O infectado foi derrotado!";

    }

    atualizarTela();
}


function defender() {

    document.getElementById("mensagem").innerText =
        "Você levantou a defesa!";
}


function esquivar() {

    document.getElementById("mensagem").innerText =
        "Você desviou do ataque!";
}


function voltar() {
    window.location.href = "hud.html";
}


function fugir() {

    document.getElementById("mensagem").innerText =
        "Você fugiu do combate!";

    setTimeout(function() {

        window.location.href = "hud.html";

    }, 1000);
}