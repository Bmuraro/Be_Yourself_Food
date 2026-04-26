const formFaleConosco = document.querySelector('form');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const mensagemInput = document.getElementById('mensagem');

if (formFaleConosco) {
    formFaleConosco.addEventListener('submit', function (event) {
        let valid = true;
        let mensagensErro = [];

        const nomeValor = nomeInput.value.trim();
        const partesNome = nomeValor.split(/\s+/);

        if (nomeValor === "") {
            valid = false;
            mensagensErro.push("O campo 'Nome Completo' não pode estar em branco.");
            nomeInput.classList.add('is-invalid');
        } else if (partesNome.length < 2) {
            valid = false;
            mensagensErro.push("Por favor, insira seu nome e sobrenome.");
            nomeInput.classList.add('is-invalid');
        } else {

            let partesValidas = true;
            for (let parte of partesNome) {
                if (parte.length < 2) {
                    partesValidas = false;
                    break;
                }
            }
            if (!partesValidas) {
                valid = false;
                mensagensErro.push("Nome e sobrenome devem ter pelo menos 2 letras cada.");
                nomeInput.classList.add('is-invalid');
            } else {
                nomeInput.classList.remove('is-invalid');
                nomeInput.classList.add('is-valid');
            }
        }

        const emailValor = emailInput.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValor === "") {
            valid = false;
            mensagensErro.push("O campo 'E-mail' não pode estar em branco.");
            emailInput.classList.add('is-invalid');
        } else if (!emailRegex.test(emailValor)) {
            valid = false;
            mensagensErro.push("Por favor, insira um e-mail válido.");
            emailInput.classList.add('is-invalid');
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
        }

        const mensagemValor = mensagemInput.value.trim();

        if (mensagemValor === "") {
            valid = false;
            mensagensErro.push("O campo 'Mensagem' não pode estar em branco.");
            mensagemInput.classList.add('is-invalid');
        } else if (mensagemValor.length > 500) {
            valid = false;
            mensagensErro.push(`A mensagem deve ter no máximo 500 caracteres. (Atual: ${mensagemValor.length})`);
            mensagemInput.classList.add('is-invalid');
        } else {
            mensagemInput.classList.remove('is-invalid');
            mensagemInput.classList.add('is-valid');
        }

        if (!valid) {
            event.preventDefault();
            alert("Erros encontrados:\n\n" + mensagensErro.join("\n"));
        } else {
            alert("Mensagem enviada com sucesso!");
        }
    });
}