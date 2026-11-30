
// LOGIN DE PROFESSORES - EDUCA+BR

const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Captura os dados
    const identificacao = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;

    if (!identificacao || !senha) {
        alert("Preencha o usuário e a senha!");
        return;
    }

    // Recupera os usuários cadastrados
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Procura pelo usuário ou e-mail
    const conta = usuarios.find(function(usuario) {
        return (
            usuario.usuario.toLowerCase() === identificacao.toLowerCase() ||
            usuario.email === identificacao.toLowerCase()
        ) && usuario.senha === senha;
    });

    // Verifica as credenciais
    if (!conta) {
        alert("Usuário ou senha incorretos!");
        return;
    }

    // Cria a sessão do professor
    sessionStorage.setItem("usuarioLogado", JSON.stringify({
        usuario: conta.usuario,
        email: conta.email
    }));

    alert("Login realizado com sucesso!");

    // Redireciona para o dashboard
    window.location.href = "dashboard.html";
});
