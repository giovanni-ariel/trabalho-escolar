
// CADASTRO DE PROFESSORES - EDUCA+BR

const formulario = document.getElementById("formcadastro");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Captura os dados
    const nomeCompleto = document.getElementById("nomeCompleto").value.trim();
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;
    const email = document.getElementById("email").value.trim().toLowerCase();

    // Verifica campos vazios
    if (!nomeCompleto || !usuario || !senha || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    // Recupera os usuários cadastrados
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verifica se usuário ou e-mail já existem
    const cadastroExiste = usuarios.some(function(conta) {
        return conta.email === email ||
            conta.usuario.toLowerCase() === usuario.toLowerCase();
    });

    if (cadastroExiste) {
        alert("Este usuário ou e-mail já está cadastrado!");
        return;
    }

    // Cria o novo usuário
    const novoUsuario = {
        nomeCompleto: nomeCompleto,
        usuario: usuario,
        senha: senha,
        email: email
    };

    // Salva o cadastro
    usuarios.push(novoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");

    // Redireciona para o login
    window.location.href = "login.html";
});
