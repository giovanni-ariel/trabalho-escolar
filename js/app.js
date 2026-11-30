
import { supabase } from './supabase.js';

// Verifica se o professor está autenticado
async function protegerPagina() {

    const { data, error } = await supabase.auth.getUser();

    // Se não houver usuário autenticado,
    // retorna para a página de login
    if (error || !data.user) {

        window.location.href = "./login.html";

        return;
    }

    console.log("Professor autenticado:", data.user.id);
}

// Executa a proteção
protegerPagina();


// Configura o botão de sair
const botaoSair = document.getElementById("sair");

console.log("Botão encontrado:", botaoSair);

if (botaoSair) {

    botaoSair.addEventListener("click", async function() {

        console.log("Botão de sair clicado!");

        const { error } = await supabase.auth.signOut();

        if (error) {

            console.error("Erro ao encerrar sessão:", error);

            alert("Não foi possível sair da conta.");

            return;
        }

        window.location.href = "./login.html";

    });

}
