//melhorar os feedbacks depois (todos os alerts)
// ===== MODAL DE FEEDBACK =====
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

//lista de avatares disponíveis
const avatares = [
    '/imagens/avatares/avatar0.png',
    '/imagens/avatares/avatar1.png',
    '/imagens/avatares/avatar2.png',
    '/imagens/avatares/avatar3.png',
    '/imagens/avatares/avatar4.png',
    '/imagens/avatares/avatar5.png',
    '/imagens/avatares/avatar6.png',
    '/imagens/avatares/avatar7.png',
    '/imagens/avatares/avatar8.png',
    '/imagens/avatares/avatar9.png',
    '/imagens/avatares/avatar10.png',
];

//o ideal não é usar variável global - vou mudar isso depois
//deixei assim pq não estava funcionando como deveria sem essa variável
let indexAvatar = 0;


function lerStorage(chave){
    try{
        return JSON.parse(localStorage.getItem(chave));
    } catch {
        return null;
    }
}



//adicionado as informações do usuário logado na página
function exibeDados(){
    const usuarioLogado = lerStorage("usuarioLogado");
    const exibirAvatar = document.querySelector('#exibirAvatar');

    const nomeUsuario = document.querySelector('#nomeUsuario');
    const emailUsuario = document.querySelector('#emailUsuario');

    if(exibirAvatar && nomeUsuario && emailUsuario){
        if(usuarioLogado){

            if(usuarioLogado?.avatar){
                indexAvatar = avatares.indexOf(usuarioLogado.avatar);

                if(indexAvatar === -1){
                    indexAvatar = 0;
                }

                exibirAvatar.src = usuarioLogado.avatar;
            }   

            nomeUsuario.textContent = usuarioLogado.nome;
            emailUsuario.textContent = usuarioLogado.email;

        } else {
            exibirAvatar.src = avatares[0];

            nomeUsuario.textContent = 'nome';
            emailUsuario.textContent = 'email';
        }
    }
}


//caso o usuário não tenha cadastro, ele deve ter a opção de se cadastrar 
const opcaoCadastro = document.querySelector('#realizarCadastro');
const opcoesPerfil = document.querySelectorAll('.opcaoPerfil');

//se o usuário não estiver cadastrado, ele não terá acesso as funções histórico e itinerário
const abaItinerario = document.querySelector('#abaItinerario');
const abaHistorico = document.querySelector('#abaHistorico');


const usuarioLogado = lerStorage("usuarioLogado");
console.log(usuarioLogado);

if(usuarioLogado){
    if(opcaoCadastro){
        opcaoCadastro.style.display = 'none';
    }

} else {
    if(opcoesPerfil.length > 0){
        opcoesPerfil.forEach(elemento => elemento.style.display = 'none');
    }

    if(opcaoCadastro){
        opcaoCadastro.addEventListener('click', () => {
            window.location.replace('../html/cadastro.html');
        });
    }

    if(abaItinerario && abaHistorico){
        abaItinerario.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('Cadastre-se ou faça seu login na aba "Minha Conta" para acessar aos Itinerários!');
            window.location.replace('/index.html');
        });

        abaHistorico.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('Cadastre-se ou faça seu login na aba "Minha Conta" para acessar ao Histórico!');
            window.location.replace('/index.html');
        });
    }
}


//para editar as informações do perfil

//abre o modal de edição
const editarPerfil = document.querySelector('#editarPerfil');
const modalPerfil = document.querySelector('.modalPerfil');

if(editarPerfil && modalPerfil){
    const modalP = new bootstrap.Modal(modalPerfil);

    editarPerfil.addEventListener('click', (e) => {
        e.preventDefault();
        modalP.show();
    });
}


//adicionar ou atualizar o avatar do usuário
const editarAvatar = document.querySelector('#editarAvatar');

function controlarSetas(){
    const esquerda = document.querySelector('#esquerda');
    const direita = document.querySelector('#direita');

    if(esquerda && direita){
        esquerda.style.display = indexAvatar === 0 ? 'none' : 'block';
        direita.style.display = indexAvatar === avatares.length - 1 ? 'none' : 'block';
    }
}


const setaEsquerda = document.querySelector('#esquerda');
const setaDireita = document.querySelector('#direita');

if(setaEsquerda && setaDireita){
    setaEsquerda.addEventListener('click', () => {
        if(indexAvatar > 0){
            indexAvatar--;
            atualizaAvatar();
        }
    });

    setaDireita.addEventListener('click', () => {
        if(indexAvatar < avatares.length - 1){
            indexAvatar++;
            atualizaAvatar();
        }
    });
}


function atualizaAvatar(){
    if(!avatares[indexAvatar]){
        indexAvatar = 0;
    }

    if(editarAvatar){
        editarAvatar.src = avatares[indexAvatar];
        controlarSetas();
    }
}

exibeDados();
atualizaAvatar();



//para a visualização da senha
function visualizarSenha(){
    const iconesOlho = document.querySelectorAll('.olho-senha');

    iconesOlho.forEach(olho => {
        olho.addEventListener('click', function(){
            const campoSenha = this.parentElement.querySelector('input');

            if(campoSenha.type === 'password'){
                campoSenha.type = 'text';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            
            } else {
                campoSenha.type = 'password';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            }
        });
    });
}

visualizarSenha();



//atualiza as informações (nome e/ou senha)
function validacoes(nomePerfil, senhaAtual, novaSenha){
    const usuarioLogado = lerStorage("usuarioLogado");

    let senhaNova = '';
    let novoNome = '';

    if(nomePerfil.value.trim() != ''){

        if(nomePerfil.validity.patternMismatch){
            showModal('Use apenas letras maiusculas ou minusculas no campo nome');
            return false;
        } 
        
        novoNome = nomePerfil.value.trim();
    }
    

    if(senhaAtual.value || novaSenha.value){
        if(!senhaAtual.value || !novaSenha.value){
            showModal('Preencha todos os campos de senha!');
            return false;
        }

        if(senhaAtual.value !== usuarioLogado.senha){
            showModal('Senha atual incorreta!');
            return false;
        }

        if(novaSenha.validity.patternMismatch){
            showModal('A senha deve ter pelo menos 8 caracteres, incluindo maiúscula, número e símbolo.'); 
            return false;
        }

        senhaNova = novaSenha.value.trim(); 
    }

    return {senhaNova, novoNome};
}


//salva as alterações
const salvar = document.querySelector('#salvarPerfil');

if(salvar){
    salvar.addEventListener('click', (e) => {
        const nomePerfil = document.querySelector('#nomePerfil');
        const senhaAtual = document.querySelector('#senhaAtual');
        const novaSenha = document.querySelector('#senhaNova');
    
        const valores = validacoes(nomePerfil, senhaAtual, novaSenha);

        if(valores){
            const {senhaNova, novoNome} = valores;

            const usuariosCadastrados = lerStorage("usuarios") || [];
            const usuarioLogado = lerStorage("usuarioLogado");

            let index = usuariosCadastrados.findIndex(usuario => usuario.email === usuarioLogado.email);
            
            //o site pode travar sem essa validação
            if(index === -1){
                showModal('Erro: usuário não encontrado. Tente fazer o login novamente');
                return;
            }
            

            if(novoNome !== ''){
                usuarioLogado.nome = novoNome;
                usuariosCadastrados[index].nome = novoNome;
            }

            if(senhaNova != ''){
                usuarioLogado.senha = senhaNova;
                usuariosCadastrados[index].senha = senhaNova;
            }

            usuarioLogado.avatar = avatares[indexAvatar];
            usuariosCadastrados[index].avatar = avatares[indexAvatar];

            localStorage.setItem("usuarios", JSON.stringify(usuariosCadastrados));
            localStorage.setItem("usuarioLogado", JSON.stringify(usuarioLogado));

            showModal('Atualização realizada com sucesso!');

            exibeDados();
        }
                
        nomePerfil.value = '';
        senhaAtual.value = '';
        novaSenha.value = '';
    });
}


//saindo da conta
const sair = document.querySelector('#sairLogin');

if(sair){
    sair.addEventListener('click', () => {
        localStorage.removeItem("usuarioLogado");
        showModal('Saindo...');
        window.location.replace('../index.html');
    }); 
}


// --------------------------------------------------------------------------------------

//AVISO LAUANE: COMENTEI ESSA PARTE PQ ESTAVA SUMINDO RAPIDO...
function emDesenvolvimento(nome) {
    const aviso = document.getElementById("avisoDev");
    const mensagem = document.getElementById("mensagemAviso");

    if(!aviso || !mensagem) return;

    /*mensagem.innerText = `${nome} ainda está em desenvolvimento.`;*/

    aviso.classList.add("show");

    showModal ('Essa aba está em construção... Novidades em breve!');
    setTimeout(() => {
        aviso.classList.remove("show");
    });
}

/*function emDesenvolvimento(nome) {

    showModal(`${nome} ainda está em desenvolvimento.`);
}*/


//EM DESENVOLVIMENTO
document.addEventListener("DOMContentLoaded", () => {

    const btnFavoritos = document.querySelector('#btnFavoritos');
    const btnConfiguracoes = document.querySelector('#btnConfiguracoes');

    if(btnFavoritos){
        btnFavoritos.addEventListener('click', (e) => {
            e.preventDefault();
            emDesenvolvimento('Meus Favoritos');
            console.log("clicou favoritos");
        });
    }

    if(btnConfiguracoes){
        btnConfiguracoes.addEventListener('click', (e) => {
            e.preventDefault();
            emDesenvolvimento('Configurações');
        });
    }
});


// --------------------------------------------------------------------------------------

// PARA OS TESTES USANDO JEST
module.exports = { validacoes }; 