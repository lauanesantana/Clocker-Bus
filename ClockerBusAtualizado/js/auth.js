/* Lauane: Modal do feedback*/ 
function showModal(mensagem, callback) {
    const overlay = document.querySelector('#modal-overlay');
    const texto   = document.querySelector('#modal-mensagem');
    const botao   = document.querySelector('#modal-fechar');

    texto.textContent = mensagem;
    overlay.classList.add('ativo');

    // remove listener anterior para não acumular
    const novo = botao.cloneNode(true);
    botao.parentNode.replaceChild(novo, botao);

    novo.addEventListener('click', function () {
        overlay.classList.remove('ativo');
        if (typeof callback === 'function') callback();
    });
}

import { lerStorage } from "./storageService.js";

export function protegerMotorista(){

    const usuario = lerStorage("usuarioLogado");

    if(!usuario || usuario.tipo !== "motorista"){
        showModal("Acesso permitido apenas para motoristas.");
        window.location.href="../../login.html";
    }
}

export function protegerLogin(){

    const usuario = lerStorage("usuarioLogado");

    if(!usuario){
        window.location.href="login.html";
    }
}