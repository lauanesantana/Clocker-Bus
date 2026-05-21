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

// visualizar senha
const olhos = document.querySelectorAll('.olho-senha');

olhos.forEach(olho => {
    olho.addEventListener('click', function(){
        const input = this.parentElement.querySelector('input');

        if(input.type === "password"){
            input.type = "text";
            this.classList.replace("fa-eye","fa-eye-slash");
        }else{
            input.type = "password";
            this.classList.replace("fa-eye-slash","fa-eye");
        }
    });
});


// LOGIN
const formLogin = document.querySelector('#formLogin');

if(formLogin){
    formLogin.addEventListener('submit', function(e){
        e.preventDefault();

        const emailLogin = document.querySelector('#emailLogin').value.trim();
        const senhaLogin = document.querySelector('#senhaLogin').value.trim();

        if(!emailLogin || !senhaLogin){
            showModal("Preencha todos os campos!");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const usuario = usuarios.find(u =>
            u.email === emailLogin && u.senha === senhaLogin
        );

        if(!usuario){
            showModal("Usuário ou senha incorretos!");
            return;
        }

        localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

        // REDIRECIONAMENTO INTELIGENTE
        if(usuario.tipo === "motorista"){
            window.location.href = "../html/motorista/gerenciarRotas.html";
        }else{
            window.location.href = "../index.html";
        }
    });
}