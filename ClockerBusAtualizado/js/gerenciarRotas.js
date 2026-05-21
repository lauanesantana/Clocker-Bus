//Lauane: MODAL DE FEEDBACK
function showModal(mensagem, callback) {
    const overlay = document.querySelector('#modal-feedback-overlay');
    const texto   = document.querySelector('#modal-feedback-msg');
    const botao   = document.querySelector('#modal-feedback-fechar');

    texto.textContent = mensagem;
    overlay.classList.add('ativo');

    const novo = botao.cloneNode(true);
    botao.parentNode.replaceChild(novo, botao);

    novo.addEventListener('click', function () {
        overlay.classList.remove('ativo');
        if (typeof callback === 'function') callback();
    });
}

// Substitui o confirm() nativo
function showConfirm(mensagem, onConfirmar) {
    const overlay  = document.querySelector('#modal-confirm-overlay');
    const texto    = document.querySelector('#modal-confirm-msg');
    const btnOk    = document.querySelector('#modal-confirm-ok');
    const btnCancelar = document.querySelector('#modal-confirm-cancel');

    texto.textContent = mensagem;
    overlay.classList.add('ativo');

    // Remove listeners anteriores para não acumular
    const novoOk = btnOk.cloneNode(true);
    const novoCancelar = btnCancelar.cloneNode(true);
    btnOk.parentNode.replaceChild(novoOk, btnOk);
    novoCancelar.parentNode || btnCancelar.parentNode;
    novoOk.parentNode.replaceChild(novoCancelar, novoOk.nextElementSibling || novoOk.parentNode.querySelector('#modal-confirm-cancel'));

    novoOk.addEventListener('click', function () {
        overlay.classList.remove('ativo');
        if (typeof onConfirmar === 'function') onConfirmar();
    });

    novoCancelar.addEventListener('click', function () {
        overlay.classList.remove('ativo');
    });
}

// Substitui o prompt() nativo
// valorAtual: preenche o input com um valor inicial (opcional)
// onConfirmar: callback chamado com o valor digitado
function showPrompt(mensagem, valorAtual, onConfirmar) {
    const overlay  = document.querySelector('#modal-prompt-overlay');
    const texto    = document.querySelector('#modal-prompt-msg');
    const input    = document.querySelector('#modal-prompt-input');
    const btnOk    = document.querySelector('#modal-prompt-ok');
    const btnCancelar = document.querySelector('#modal-prompt-cancel');

    texto.textContent = mensagem;
    input.value = valorAtual || '';
    overlay.classList.add('ativo');
    input.focus();

    // Remove listeners anteriores para não acumular
    const novoOk = btnOk.cloneNode(true);
    const novoCancelar = btnCancelar.cloneNode(true);
    btnOk.parentNode.replaceChild(novoOk, btnOk);
    btnCancelar.parentNode.replaceChild(novoCancelar, btnCancelar);

    const fechar = () => overlay.classList.remove('ativo');

    novoOk.addEventListener('click', function () {
        const valor = input.value.trim();
        fechar();
        if (typeof onConfirmar === 'function') onConfirmar(valor || null);
    });

    novoCancelar.addEventListener('click', function () {
        fechar();
        if (typeof onConfirmar === 'function') onConfirmar(null);
    });

    // Confirma com Enter
    input.onkeydown = function (e) {
        if (e.key === 'Enter') novoOk.click();
        if (e.key === 'Escape') novoCancelar.click();
    };
}


// ===== LÓGICA DAS ROTAS =====

const containerLista = document.querySelector('.lista-rotas');
const btnNovaRota = document.querySelector('.btn-nova-rota');

function obterRotas() {
    return JSON.parse(localStorage.getItem('rotasClockerBus')) || [];
}

function salvarRotas(rotas) {
    localStorage.setItem('rotasClockerBus', JSON.stringify(rotas));
}

function renderizarRotas() {
    if (!containerLista) return;

    const rotas = obterRotas();
    containerLista.innerHTML = '';

    if (rotas.length === 0) {
        containerLista.innerHTML = `
            <article class="card-vazio">
                <i class="fa-solid fa-bus" style="font-size: 2rem; color: #ccc; margin-bottom: 10px;"></i>
                <p>Nenhuma rota cadastrada no momento.</p>
            </article>
        `;
        return;
    }

    rotas.forEach(rota => {
        const statusAtual = rota.status || 'Em operação';
        const classeStatus = statusAtual === 'Pausada' ? 'pausado' : 'ativo';
        const qtdParadas = rota.pontos ? rota.pontos.length : 0;

        const botaoStatus = statusAtual === 'Pausada'
            ? `<button class="btn-acao iniciar" onclick="alterarStatusRota(${rota.id}, 'Em operação')" title="Iniciar Rota"><i class="fa-solid fa-play"></i></button>`
            : `<button class="btn-acao pausar" onclick="alterarStatusRota(${rota.id}, 'Pausada')" title="Pausar Rota"><i class="fa-solid fa-pause"></i></button>`;

        const article = document.createElement('article');
        article.className = 'card-rota-motorista';

        article.innerHTML = `
            <div class="info-rota">
                <h3>${rota.linha}</h3>
                <p>
                    <i class="fa-solid fa-clock"></i>
                    Saída: ${rota.saida}
                </p>
                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${qtdParadas} paradas cadastradas
                </p>
                <span class="status ${classeStatus}">
                    ● ${statusAtual}
                </span>
            </div>

            <div class="acoes-rota">
                ${botaoStatus}
                <button class="btn-acao editar" onclick="editarRota(${rota.id})" title="Editar Rota">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="btn-acao excluir" onclick="excluirRota(${rota.id})" title="Excluir Rota">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        containerLista.appendChild(article);
    });
}


// confirm() → showConfirm()
window.excluirRota = function(id) {
    showConfirm('Tem certeza que deseja excluir permanentemente esta rota?', function () {
        let rotas = obterRotas();
        rotas = rotas.filter(r => r.id !== id);
        salvarRotas(rotas);
        renderizarRotas();
    });
};


// prompt() encadeado → showPrompt() encadeado
window.editarRota = function(id) {
    const rotas = obterRotas();
    const index = rotas.findIndex(r => r.id === id);

    if (index === -1) return;

    // 1º prompt: nome da linha
    showPrompt(
        'Edite o número e nome da linha:',
        rotas[index].linha,
        function (novoNome) {
            if (!novoNome) return; // cancelou ou deixou vazio

            // 2º prompt: horário de saída
            showPrompt(
                'Edite o horário de saída:',
                rotas[index].saida,
                function (novaSaida) {
                    rotas[index].linha = novoNome;
                    if (novaSaida) rotas[index].saida = novaSaida;

                    salvarRotas(rotas);
                    renderizarRotas();
                }
            );
        }
    );
};


let idRastreamentoMotorista = null;
let socketMotorista = null;

window.alterarStatusRota = function(id, novoStatus) {
    const rotas = obterRotas();
    const index = rotas.findIndex(r => r.id === id);

    if (index !== -1) {
        rotas[index].status = novoStatus;
        salvarRotas(rotas);
        renderizarRotas();

        if (novoStatus === 'Em operação') {
            showModal('Viagem iniciada! Transmitindo seu GPS para os passageiros...');

            if (!socketMotorista) {
                socketMotorista = io('https://projeto-clocker-bus.onrender.com');
            }

            if ('geolocation' in navigator) {
                idRastreamentoMotorista = navigator.geolocation.watchPosition(function(posicao) {
                    const gpsData = {
                        linha: rotas[index].linha,
                        lat: posicao.coords.latitude,
                        lng: posicao.coords.longitude
                    };

                    socketMotorista.emit('enviar_gps', gpsData);

                }, function(erro) {
                    console.log('Erro no GPS do Motorista', erro);
                    showModal('Por favor, ative a localização do seu dispositivo para iniciar a rota.');
                }, { enableHighAccuracy: true });
            }

        } else if (novoStatus === 'Pausada') {
            if (idRastreamentoMotorista) {
                navigator.geolocation.clearWatch(idRastreamentoMotorista);
                showModal('Viagem pausada. Transmissão de GPS interrompida.');
            }
        }
    }
};


// prompt() encadeado → showPrompt() encadeado
if (btnNovaRota) {
    btnNovaRota.addEventListener('click', () => {

        // 1º prompt: nome da linha
        showPrompt(
            'Digite o número e destino da nova linha (Ex: 099 - Bairro Novo):',
            '',
            function (nomeDaLinha) {
                if (!nomeDaLinha) return; // cancelou ou deixou vazio

                // 2º prompt: horário
                showPrompt(
                    'Qual o horário previsto de saída? (Ex: 07:30)',
                    '',
                    function (horarioSaida) {
                        let rotas = obterRotas();

                        const novaRota = {
                            id: rotas.length > 0 ? Math.max(...rotas.map(r => r.id)) + 1 : 1,
                            linha: nomeDaLinha,
                            saida: horarioSaida || '--:--',
                            previsao: 'No horário',
                            chegada: '--:--',
                            pontos: [],
                            status: 'Em operação',
                            imagem: 'https://via.placeholder.com/100x70?text=Novo'
                        };

                        rotas.push(novaRota);
                        salvarRotas(rotas);
                        renderizarRotas();
                    }
                );
            }
        );
    });
}

renderizarRotas();


if (typeof module !== 'undefined') {
    module.exports = { obterRotas, salvarRotas, renderizarRotas, showPrompt  };
}

// Selecionando os elementos principais do HTML
/*const containerLista = document.querySelector('.lista-rotas');
const btnNovaRota = document.querySelector('.btn-nova-rota');

function obterRotas() {
    return JSON.parse(localStorage.getItem('rotasClockerBus')) || [];
}

function salvarRotas(rotas) {
    localStorage.setItem('rotasClockerBus', JSON.stringify(rotas));
}

function renderizarRotas() {
    if (!containerLista) return;

    const rotas = obterRotas();
    containerLista.innerHTML = ''; 

    if (rotas.length === 0) {
        containerLista.innerHTML = `
            <article class="card-vazio">
                <i class="fa-solid fa-bus" style="font-size: 2rem; color: #ccc; margin-bottom: 10px;"></i>
                <p>Nenhuma rota cadastrada no momento.</p>
            </article>
        `;
        return;
    }

    rotas.forEach(rota => {
        const statusAtual = rota.status || 'Em operação';
        const classeStatus = statusAtual === 'Pausada' ? 'pausado' : 'ativo';
        const qtdParadas = rota.pontos ? rota.pontos.length : 0;

        const botaoStatus = statusAtual === 'Pausada' 
            ? `<button class="btn-acao iniciar" onclick="alterarStatusRota(${rota.id}, 'Em operação')" title="Iniciar Rota"><i class="fa-solid fa-play"></i></button>`
            : `<button class="btn-acao pausar" onclick="alterarStatusRota(${rota.id}, 'Pausada')" title="Pausar Rota"><i class="fa-solid fa-pause"></i></button>`;

        const article = document.createElement('article');
        article.className = 'card-rota-motorista';
        
        article.innerHTML = `
            <div class="info-rota">
                <h3>${rota.linha}</h3>
                <p>
                    <i class="fa-solid fa-clock"></i>
                    Saída: ${rota.saida}
                </p>
                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${qtdParadas} paradas cadastradas
                </p>
                <span class="status ${classeStatus}">
                    ● ${statusAtual}
                </span>
            </div>

            <div class="acoes-rota">
                ${botaoStatus}
                <button class="btn-acao editar" onclick="editarRota(${rota.id})" title="Editar Rota">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="btn-acao excluir" onclick="excluirRota(${rota.id})" title="Excluir Rota">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        
        containerLista.appendChild(article);
    });
}

window.excluirRota = function(id) {
    if(confirm("Tem certeza que deseja excluir permanentemente esta rota?")) {
        let rotas = obterRotas();
        rotas = rotas.filter(r => r.id !== id);
        salvarRotas(rotas);
        renderizarRotas(); 
    }
};

window.editarRota = function(id) {
    const rotas = obterRotas();
    const index = rotas.findIndex(r => r.id === id);
    
    if(index !== -1) {
        const novoNome = prompt("Edite o número e nome da linha:", rotas[index].linha);
        const novaSaida = prompt("Edite o horário de saída:", rotas[index].saida);
        
        if(novoNome && novoNome.trim() !== "") {
            rotas[index].linha = novoNome.trim();
            if(novaSaida) rotas[index].saida = novaSaida.trim();
            
            salvarRotas(rotas);
            renderizarRotas();
        }
    }
};
let idRastreamentoMotorista = null;
let socketMotorista = null;

window.alterarStatusRota = function(id, novoStatus) {
    const rotas = obterRotas();
    const index = rotas.findIndex(r => r.id === id);
    
    if(index !== -1) {
        rotas[index].status = novoStatus;
        salvarRotas(rotas);
        renderizarRotas(); 

        if (novoStatus === 'Em operação') {
            showModal("Viagem iniciada! Transmitindo seu GPS para os passageiros...");
            
            if (!socketMotorista) {
                socketMotorista = io('https://projeto-clocker-bus.onrender.com'); 
            }
            
            if ('geolocation' in navigator) {
                idRastreamentoMotorista = navigator.geolocation.watchPosition(function(posicao) {
                    const gpsData = {
                        linha: rotas[index].linha,
                        lat: posicao.coords.latitude,
                        lng: posicao.coords.longitude
                    };

                   
                    socketMotorista.emit('enviar_gps', gpsData);
        
                }, function(erro) {
                    console.log("Erro no GPS do Motorista", erro);
                    showModal("Por favor, ative a localização do seu dispositivo para iniciar a rota.");
                }, { enableHighAccuracy: true });
            }

        } else if (novoStatus === 'Pausada') {
            if (idRastreamentoMotorista) {
                navigator.geolocation.clearWatch(idRastreamentoMotorista);
                showModal("Viagem pausada. Transmissão de GPS interrompida.");
            }
        }
    }
};


if (btnNovaRota) {
    btnNovaRota.addEventListener('click', () => {
        const nomeDaLinha = prompt("Digite o número e destino da nova linha\n(Ex: 099 - Bairro Novo):");
        if (!nomeDaLinha || nomeDaLinha.trim() === "") return;

        const horarioSaida = prompt("Qual o horário previsto de saída?\n(Ex: 07:30)");

        let rotas = obterRotas();
        
        const novaRota = {
            id: rotas.length > 0 ? Math.max(...rotas.map(r => r.id)) + 1 : 1,
            linha: nomeDaLinha.trim(),
            saida: horarioSaida || "--:--",
            previsao: "No horário",
            chegada: "--:--",
            pontos: [], 
            status: "Em operação",
            imagem: "https://via.placeholder.com/100x70?text=Novo"
        };

        rotas.push(novaRota);
        salvarRotas(rotas);
        renderizarRotas();
    });
}

renderizarRotas();*/