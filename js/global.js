
// FUNÇÕES GLOBAIS DA PLATAFORMA EDUCA+BR

(function () {

    // Recupera o tema salvo
    function carregarTema() {
        const temaSalvo = localStorage.getItem("aparencia") || "claro";

        aplicarTema(temaSalvo);
    }

    // Aplica o tema escolhido
    function aplicarTema(modo) {
        if (modo === "escuro") {
            document.body.classList.add("modo-escuro");
        } else {
            document.body.classList.remove("modo-escuro");
        }
    }

    // Identifica o professor conectado
    function atualizarNomeProfessor() {
        const sessao = JSON.parse(
            sessionStorage.getItem("usuarioLogado")
        );

        const usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        if (!sessao) {
            return;
        }

        const conta = usuarios.find(function (usuario) {
            return usuario.email === sessao.email;
        });

        const nome = conta
            ? (conta.nomeCompleto || conta.usuario)
            : sessao.usuario;

        document.querySelectorAll(".js-nome-professor").forEach(function (elemento) {
            elemento.textContent = nome || "Professor";
        });
    }

    // Disponibiliza as funções para outros arquivos
    window.EducaBR = {
        aplicarTema: aplicarTema,
        carregarTema: carregarTema,
        atualizarNomeProfessor: atualizarNomeProfessor
    };

    // Executa as funções ao abrir uma página
    carregarTema();
    atualizarNomeProfessor();

})();
