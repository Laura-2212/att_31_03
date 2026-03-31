    const formulario = document.getElementById("formulario");
    const mensagemErro = document.getElementById("mensagemErro");
    const lista = document.getElementById("listaConfirmados");

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const telefone = document.getElementById("telefone");
    const idade = document.getElementById("idade");
    const cidade = document.getElementById("cidade");

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        if (
            nome.value === "" ||
            email.value === "" ||
            telefone.value === "" ||
            idade.value === "" ||
            cidade.value === ""
        ) {
            mensagemErro.textContent = "Preencha todos os campos obrigatórios.";
            return;
        }

        mensagemErro.textContent = "";

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <span><strong>${nome.value}</strong> - ${email.value}</span>
            <button class="remover">Remover</button>
        `;

        card.querySelector(".remover").addEventListener("click", function() {
            card.remove();
        });

        lista.appendChild(card);

        formulario.reset();
    });

    // Modo escuro
    document.getElementById("modoEscuro").addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });

    // Limpar formulário com ESC
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            formulario.reset();
            mensagemErro.textContent = "";
        }
    });
    