<script setup>
import { onMounted, ref } from 'vue'
import { pedir } from '../api'

const mensagem = ref('')
const erro = ref('')
const aGuardar = ref(false)
const turmas = ref([])
const mostrarEncarregado = ref(false)
const avisoEncarregado = ref('')

const vazio = () => ({ identificador: '', nome: '', dataNascimento: '', turmaId: '' })
const aluno = ref(vazio())

onMounted(async () => {
  try {
    turmas.value = (await pedir('/estrutura')).turmas
  } catch (e) {
    erro.value = e.message
  }
})

async function guardar() {
  mensagem.value = ''
  erro.value = ''
  aGuardar.value = true

  try {
    const dados = await pedir('/alunos', { method: 'POST', body: JSON.stringify(aluno.value) })
    mensagem.value = dados.mensagem
    aluno.value = vazio()
  } catch (e) {
    erro.value = e.message
  } finally {
    aGuardar.value = false
  }
}

function guardarEncarregado(e) {
  avisoEncarregado.value = 'Formulário validado. Os dados do encarregado ainda não são guardados.'
  e.target.reset()
}
</script>

<template>
<div>
<header>
<h1>Registar aluno</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<p v-if="erro" class="erro" role="alert">{{ erro }}</p>
<section class="cartao">
<h2>Dados do aluno</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c5">Identificador *</label>
<input id="c5" v-model="aluno.identificador" type="text" placeholder="20244111" required>
</div>
<div class="campo">
<label for="c6">Nome completo *</label>
<input id="c6" v-model="aluno.nome" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c7">Data de nascimento *</label>
<input id="c7" v-model="aluno.dataNascimento" type="date" placeholder="" required>
</div>
<div class="campo">
<label for="c8">Turma *</label>
<select id="c8" v-model="aluno.turmaId" required>
<option value="">Seleccionar</option>
<option v-for="t in turmas" :key="t.id" :value="t.id">{{ t.designacao }}</option>
</select>
<p v-if="!turmas.length">Sem turmas disponíveis. <RouterLink to="/estrutura">Registar turma</RouterLink></p>
</div>
<div class="largo">
<button type="submit" :disabled="aGuardar">Guardar aluno</button>
</div>
</form>
</section>
<button type="button" @click="mostrarEncarregado = !mostrarEncarregado">
  {{ mostrarEncarregado ? 'Fechar encarregado' : '+ Adicionar encarregado' }}
</button>

<section v-show="mostrarEncarregado" class="cartao" style="margin-top: 20px">
  <h2>Encarregado de educação</h2>
  <p v-if="avisoEncarregado" class="aviso" role="status">{{ avisoEncarregado }}</p>
  <form class="grelha" @submit.prevent="guardarEncarregado">
    <div class="campo">
      <label for="enc-nome">Nome completo *</label>
      <input id="enc-nome" required>
    </div>
    <div class="campo">
      <label for="enc-tel">Telefone *</label>
      <input id="enc-tel" type="tel" placeholder="9XX XXX XXX" required>
    </div>
    <div class="campo">
      <label for="enc-email">Email</label>
      <input id="enc-email" type="email" placeholder="nome@exemplo.com">
    </div>
    <div class="largo">
      <button type="submit">Guardar encarregado</button>
    </div>
  </form>
</section>
</div>
</template>
