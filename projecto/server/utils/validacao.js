// Validações comuns a alunos e encarregados
export const campo = valor => (typeof valor === 'string' ? valor.trim() : '');

// Aceita espaços e o indicativo +244; guarda só os 9 algarismos
export const limparTelefone = valor => campo(valor).replace(/\s+/g, '').replace(/^\+244/, '');

export const telefoneValido = valor => /^9\d{8}$/.test(valor);

export const emailValido = valor => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

// Devolve os dados limpos ou uma mensagem de erro
export function validarEncarregado(corpo, encarregados, idActual) {
    const dados = {
        nome: campo(corpo.nome),
        telefone: limparTelefone(corpo.telefone),
        email: campo(corpo.email)
    };

    if (!dados.nome || !dados.telefone) {
        return { estado: 400, mensagem: 'Preencha o nome e o telefone do encarregado.' };
    }

    if (!telefoneValido(dados.telefone)) {
        return { estado: 400, mensagem: 'O telefone deve ter 9 algarismos e começar por 9.' };
    }

    if (dados.email && !emailValido(dados.email)) {
        return { estado: 400, mensagem: 'O email é inválido.' };
    }

    if (encarregados.some(e => e.id !== idActual && e.telefone === dados.telefone)) {
        return {
            estado: 409,
            mensagem: 'Já existe um encarregado com esse telefone. Seleccione-o na lista de encarregados registados.'
        };
    }

    return { dados };
}
