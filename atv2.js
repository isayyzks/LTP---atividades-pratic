class Aluno {
    constructor(nome, email, senha) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }
}

class CadastroAluno {

    validar(aluno) {

        if (aluno.nome.length < 3) {
            throw new Error("O nome deve possuir pelo menos 3 caracteres.");
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexEmail.test(aluno.email)) {
            throw new Error("E-mail inválido.");
        }

        if (aluno.senha.length < 8) {
            throw new Error("A senha deve possuir pelo menos 8 caracteres.");
        }

        const regexNumero = /\d/;

        if (!regexNumero.test(aluno.senha)) {
            throw new Error("A senha deve possuir pelo menos um número.");
        }
    }

    salvar(aluno) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Aluno cadastrado com sucesso");
            }, 3000);
        });
    }
}

const aluno = new Aluno(
    "João",
    "joao@gmail.com",
    "abc12345"
);

const cadastro = new CadastroAluno();

async function executar() {
    try {
        cadastro.validar(aluno);

        const resposta = await cadastro.salvar(aluno);

        console.log(resposta);
    }
    catch (erro) {
        console.log(erro.message);
    }
}

executar();