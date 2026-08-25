let itemSelecionado = "";

function selecionarItem(nome, descricao, icone) {

    itemSelecionado = nome;

    document.getElementById("nomeItem").innerText = nome;

    document.getElementById("descricao").innerText = descricao;

    document.getElementById("iconeItem").innerText = icone;
}

function equiparItem() {

    if (itemSelecionado == "") {
        alert("Selecione um item primeiro!");
        return;
    }

    alert(itemSelecionado + " equipado!");
}

function voltar() {
    window.location.href = "hud.html";
}

function irParaCombate() {
    window.location.href = "combate.html";
}