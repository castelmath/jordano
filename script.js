const form = document.getElementById("formCadastro");
const btnEnviar = document.getElementById("btnEnviar");
const lista = document.getElementById("listaCadastros");
const btnLimpar = document.getElementById("btnLimpar");

const msgErro = document.getElementById("mensagemErro");
const msgDuplicado = document.getElementById("mensagemDuplicado");

// Array para armazenar cadastros
let cadastros = [];

// Função para atualizar a lista na tela
function atualizarLista() {
    lista.innerHTML = "";
    cadastros.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.nome} - ${c.email}`;
        lista.appendChild(li);
    });
}

btnEnviar.addEventListener("click", () => {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // Esconde mensagens de erro
    msgErro.classList.add("oculto");
    msgDuplicado.classList.add("oculto");

    // Validação
    if (!nome || !email || !senha) {
        msgErro.classList.remove("oculto");
        return;
    }

    // Verificar duplicados
    const duplicado = cadastros.some(
        c => c.nome.toLowerCase() === nome.toLowerCase() &&
             c.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicado) {
        msgDuplicado.classList.remove("oculto");
        return;
    }

    // Adicionar cadastro
    cadastros.push({ nome, email });

    // Limpar campos
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("senha").value = "";

    // Atualizar lista
    atualizarLista();
});

// Botão limpar lista
btnLimpar.addEventListener("click", () => {
    cadastros = [];
    atualizarLista();
});
