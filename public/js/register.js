    function togglePassword(inputId, iconId) {
        const passwordInput = document.getElementById(inputId);
        const toggleIcon = document.getElementById(iconId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleIcon.classList.remove("bi-eye");
            toggleIcon.classList.add("bi-eye-slash");
        } else {
            passwordInput.type = "password";
            toggleIcon.classList.remove("bi-eye-slash");
            toggleIcon.classList.add("bi-eye");
        }
    }

    document.getElementById("accountType").addEventListener("change", function () {
        const clienteFields = document.getElementById("cliente-fields");
        const fornecedorFields = document.getElementById("fornecedor-fields");
        const empresaFields = document.getElementById("empresa-fields");

        clienteFields.style.display = "none";
        fornecedorFields.style.display = "none";
        empresaFields.style.display = "none";

        document.getElementById("cpf").removeAttribute("required");
        document.getElementById("cnpj-fornecedor").removeAttribute("required");
        document.getElementById("companyName").removeAttribute("required");
        document.getElementById("cnpj-empresa").removeAttribute("required");
        document.getElementById("tradeName").removeAttribute("required");

        if (this.value === "cliente") {
            clienteFields.style.display = "block";
            document.getElementById("cpf").setAttribute("required", "required");
        } else if (this.value === "fornecedor") {
            fornecedorFields.style.display = "block";
            document.getElementById("cnpj-fornecedor").setAttribute("required", "required");
            document.getElementById("companyName").setAttribute("required", "required");
        } else if (this.value === "empresa") {
            empresaFields.style.display = "block";
            document.getElementById("cnpj-empresa").setAttribute("required", "required");
            document.getElementById("tradeName").setAttribute("required", "required");
        }
    });

    document.getElementById("cpf").addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length <= 11) {
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        }
        e.target.value = value;
    });

    function maskCNPJ(e) {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length <= 14) {
            value = value.replace(/(\d{2})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1/$2");
            value = value.replace(/(\d{4})(\d{1,2})$/, "$1-$2");
        }
        e.target.value = value;
    }

    document.getElementById("cnpj-fornecedor").addEventListener("input", maskCNPJ);
    document.getElementById("cnpj-empresa").addEventListener("input", maskCNPJ);

    document.getElementById("registerForm").addEventListener("submit", function (e) {
        e.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        if (password !== confirmPassword) {
            showAlert("As senhas não coincidem!", "error");
            return;
        }

        if (!terms) {
            showAlert("Você precisa aceitar os termos e condições.", "error");
            return;
        }

        showAlert("Cadastro realizado com sucesso!", "success");
    });

    function showAlert(message, type) {
        const alertDiv = document.createElement("div");
        alertDiv.className = `alert alert-${
          type === "success" ? "success" : "danger"
        } alert-dismissible fade show position-fixed top-0 end-0 m-3`;
        alertDiv.style.zIndex = "9999";
        alertDiv.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
        document.body.appendChild(alertDiv);

        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }