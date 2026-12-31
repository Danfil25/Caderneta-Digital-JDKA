<script setup>
import { onMounted, ref } from 'vue'
import { pedir } from '../api'

const mensagem = ref('')
const erro = ref('')
const aGuardar = ref(false)
const turmas = ref([])
const encarregados = ref([])
const opcao = ref('sem')
const encarregadoId = ref('')
const vazioEncarregado = () => ({ nome: '', telefone: '', email: '' })
const encarregado = ref(vazioEncarregado())

const vazio = () => ({ identificador: '', nome: '', dataNascimento: '', turmaId: '', sexo: '', bi: '', telefone: '', email: '' })
const aluno = ref(vazio())

onMounted(async () => {
  try {
    turmas.value = (await pedir('/estrutura')).turmas
    encarregados.value = await pedir('/encarregados')
  } catch (e) {
    erro.value = e.message
  }
})

async function guardar() {
  mensagem.value = ''
  erro.value = ''
  aGuardar.value = true

  const corpo = { ...aluno.value }
  if (opcao.value === 'novo') corpo.encarregado = encarregado.value
  if (opcao.value === 'existente') corpo.encarregado = { id: encarregadoId.value }

  try {
    const dados = await pedir('/alunos', { method: 'POST', body: JSON.stringify(corpo) })
    mensagem.value = dados.mensagem
    aluno.value = vazio()
    encarregado.value = vazioEncarregado()
    encarregadoId.value = ''
    opcao.value = 'sem'
    window.scrollTo({ top: 0 })
    encarregados.value = await pedir('/encarregados')
  } catch (e) {
    erro.value = e.message
    window.scrollTo({ top: 0 })
  } finally {
    aGuardar.value = false
  }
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
<div class="campo">
<label for="sexo">Sexo *</label>
<select id="sexo" v-model="aluno.sexo" required>
<option value="">Seleccionar</option>
<option>Masculino</option>
<option>Feminino</option>
</select>
</div>
<div class="campo">
<label for="bi">Bilhete de identidade *</label>
<input id="bi" v-model="aluno.bi" maxlength="14" placeholder="000000000LA000" required>
</div>
<div class="campo">
<label for="tel">Telefone *</label>
<input id="tel" v-model="aluno.telefone" type="tel" placeholder="9XX XXX XXX" required>
</div>
<div class="campo">
<label for="email">Email (opcional)</label>
<input id="email" v-model="aluno.email" type="email" placeholder="nome@exemplo.com">
</div>
<h2 class="largo">Encarregado de educação</h2>
<div class="campo largo">
<label for="enc-opcao">Encarregado</label>
<select id="enc-opcao" v-model="opcao">
<option value="sem">Sem encarregado</option>
<option value="novo">Registar novo encarregado</option>
<option value="existente">Seleccionar um já registado</option>
</select>
</div>
<template v-if="opcao === 'novo'">
<div class="campo">
<label for="enc-nome">Nome completo *</label>
<input id="enc-nome" v-model="encarregado.nome" required>
</div>
<div class="campo">
<label for="enc-tel">Telefone *</label>
<input id="enc-tel" v-model="encarregado.telefone" type="tel" placeholder="9XX XXX XXX" required>
</div>
<div class="campo">
<label for="enc-email">Email</label>
<input id="enc-email" v-model="encarregado.email" type="email" placeholder="nome@exemplo.com">
</div>
</template>
<div v-if="opcao === 'existente'" class="campo">
<label for="enc-id">Encarregado registado *</label>
<select id="enc-id" v-model="encarregadoId" required>
<option value="">Seleccionar</option>
<option v-for="e in encarregados" :key="e.id" :value="e.id">{{ e.nome }} ({{ e.telefone }})</option>
</select>
</div>
<div class="largo">
<button type="submit" :disabled="aGuardar">Guardar aluno</button>
</div>
</form>
</section>
</div>
</template>
