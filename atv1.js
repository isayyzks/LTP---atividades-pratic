class ValidadorCadastro {

    validarNome(nome) {
        if (nome.length < 3) {
            throw new Error("O nome deve possuir pelo menos 3 caracteres.");
        }
    }

    validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regex.test(email)) {
            throw new Error("E-mail inválido.");
        }
    }

    validarSenha(senha) {
        if (senha.length < 8) {
            throw new Error("A senha deve possuir pelo menos 8 caracteres.");
        }
    }
}


const validador = new ValidadorCadastro();

try {
    validador.validarNome("Jo");
    validador.validarEmail("joao@gmail.com");
    validador.validarSenha("abc12345");

    console.log("Cadastro válido.");
}
catch (erro) {
    console.log(erro.message);
}