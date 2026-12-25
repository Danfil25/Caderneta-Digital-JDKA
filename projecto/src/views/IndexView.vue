
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Dados introduzidos pelo utilizador
const username = ref('');
const password = ref('');

// Estado do formulário
const mensagemErro = ref('');
const carregando = ref(false);

// Função de autenticação
async function iniciarSessao() {
    mensagemErro.value = '';
    carregando.value = true;

    try {
        const resposta = await fetch(
            'http://localhost:3000/api/auth/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username.value,
                    password: password.value
                })
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem);
        }

        // Guardar o token e os dados do utilizador
        sessionStorage.setItem('token', dados.token);
        sessionStorage.setItem(
            'utilizador',
            JSON.stringify(dados.utilizador)
        );

        // Entrar no painel
        router.push('/painel');

    } catch (erro) {
        mensagemErro.value =
            erro.message || 'Não foi possível efectuar o login.';
    } finally {
        carregando.value = false;
    }
}
</script>

<template>
    <div>
        <main class="entrada">
            <section class="cartao">
                <h1>Caderneta Digital</h1>
                <p>Coordenador de turno</p>

                <form class="grelha" @submit.prevent="iniciarSessao">

                    <div class="campo largo">
                        <label for="c1">Nome de utilizador *</label>

                        <input
                            id="c1"
                            type="text"
                            placeholder="ex.: m.silva"
                            v-model="username"
                            required
                        >
                    </div>

                    <div class="campo largo">
                        <label for="c2">Palavra-passe *</label>

                        <input
                            id="c2"
                            type="password"
                            v-model="password"
                            required
                        >
                    </div>

                    <p v-if="mensagemErro" class="largo">
                        {{ mensagemErro }}
                    </p>

                    <div class="largo">
                        <button type="submit" :disabled="carregando">
                            {{ carregando ? 'A verificar...' : 'Iniciar sessão' }}
                        </button>
                    </div>

                </form>
            </section>
        </main>
    </div>
</template>
