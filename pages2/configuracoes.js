
// CONFIGURAÇÕES DE APARÊNCIA E NOTIFICAÇÕES

const aparencia = document.getElementById("aparencia");
const notificacoesPlataforma = document.getElementById("notificacoes-plataforma");
const lembretesAtividades = document.getElementById("lembretes-atividades");

/* =================================
   CONFIGURAÇÃO DE APARÊNCIA
================================= */

// Recupera o tema salvo no navegador
const aparenciaSalva = localStorage.getItem("aparencia") || "claro";

// Exibe o tema atualmente selecionado
aparencia.value = aparenciaSalva;

// Aplica o tema ao abrir a página
window.EducaBR.aplicarTema(aparenciaSalva);

// Detecta quando o professor altera o tema
aparencia.addEventListener("change", function () {
    const novoTema = aparencia.value;

    // Salva a preferência
    localStorage.setItem("aparencia", novoTema);

    // Aplica o novo tema
    window.EducaBR.aplicarTema(novoTema);
});

/* =================================
   CONFIGURAÇÃO DE NOTIFICAÇÕES
================================= */

// Recupera as preferências salvas
const notificacoesSalvas = localStorage.getItem("notificacoesPlataforma");
const lembretesSalvos = localStorage.getItem("lembretesAtividades");

// Exibe as preferências atuais
notificacoesPlataforma.checked = notificacoesSalvas === null
    ? true
    : notificacoesSalvas === "true";

lembretesAtividades.checked = lembretesSalvos === null
    ? true
    : lembretesSalvos === "true";

// Salva cada alteração dos interruptores
notificacoesPlataforma.addEventListener("change", function () {
    localStorage.setItem("notificacoesPlataforma", notificacoesPlataforma.checked);
});

lembretesAtividades.addEventListener("change", function () {
    localStorage.setItem("lembretesAtividades", lembretesAtividades.checked);
});
