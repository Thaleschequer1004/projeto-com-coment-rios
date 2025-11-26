document.addEventListener('DOMContentLoaded', function () {

    const formLogin = document.getElementById('formLogin');
    const inputUsuario = document.getElementById('usuario');
    const inputSenha = document.getElementById('senha');
    const msgErro = document.getElementById('msgErro');

    formLogin.addEventListener('submit', function (e) {
        e.preventDefault(); /* Impede o recarregamento da página */

        /* Pega os valores e limpa */
        const usuario = inputUsuario.value.toLowerCase().trim();
        const senha = inputSenha.value.trim();

        /*R eset visual (remove bordas vermelhas antes de validar) */
        inputUsuario.classList.remove('erro-borda');
        inputSenha.classList.remove('erro-borda');
        msgErro.textContent = '';

        let destino = '';
        let loginValido = false;

        /*Lógica de validação*/


        if (usuario === 'tecnico' && senha === '162534') {
            loginValido = true;
            destino = '../técnico/tecnico_minhas_horas.html';
        }

        else if (usuario === 'encarregado' && senha === '654321') {
            loginValido = true;
            destino = "../encarregado/encarregado_solicitacoes.html";
        }

        else if ((usuario === 'gerente') && senha === '123456') {
            loginValido = true;
            destino = '../gestor/gestor_dashboard.html';
        }

        if (loginValido) {
            /* Sucesso */
            window.location.href = destino;
        } else {
            /* Erro(Heurística: Feedback Visual) */
            msgErro.textContent = 'Usuário ou senha incorretos.';
            inputUsuario.classList.add('erro-borda');
            inputSenha.classList.add('erro-borda');

            /* Limpa senha e foca para tentar de novo */
            inputSenha.value = '';
            inputSenha.focus();
        }
    });
});