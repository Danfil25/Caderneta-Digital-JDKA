<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { pedir } from '../api'

const router = useRouter()
const erro = ref('')
const aGuardar = ref(false)
const alunos = ref([])
const seleccionados = ref([])
const pesquisa = ref('')
const vazio = () => ({ data: '', local: '', descricao: '' })
const ocorrencia = ref(vazio())

const resultados = computed(() => {
  const t = pesquisa.value.trim().toLowerCase()
  if (!t) return []
  return alunos.value
    .filter(a => !seleccionados.value.includes(a))
    .filter(a => a.nome.toLowerCase().includes(t) || a.identificador.toLowerCase().includes(t))
    .slice(0, 8)
})

onMounted(async () => {
  try {
    alunos.value = await pedir('/alunos')
  } catch (e) {
    erro.value = e.message
  }
})

function adicionar(a) {
  seleccionados.value.push(a)
  pesquisa.value = ''
}

function remover(a) {
  seleccionados.value = seleccionados.value.filter(s => s !== a)
}

async function guardar() {
  erro.value = ''
  aGuardar.value = true

  try {
    const dados = await pedir('/ocorrencias', {
      method: 'POST',
      body: JSON.stringify({ ...ocorrencia.value, alunoIds: seleccionados.value.map(a => a.identificador) })
    })
    router.push('/ocorrencias/' + dados.ocorrencia.id)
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
<h1>Nova ocorrência</h1>
</header>
<p v-if="erro" class="erro" role="alert">{{ erro }}</p>
<form @submit.prevent="guardar">
<section class="cartao">
<h2>Acontecimento</h2>
<div class="grelha">
<div class="campo">
<label for="c9">Data *</label>
<input id="c9" v-model="ocorrencia.data" type="date" required>
</div>
<div class="campo">
<label for="c10">Local *</label>
<input id="c10" v-model="ocorrencia.local" type="text" required>
</div>
<div class="campo largo">
<label for="c11">Descrição detalhada *</label>
<textarea id="c11" v-model="ocorrencia.descricao" rows="3" placeholder="Descreva o que aconteceu" required></textarea>
</div>
</div>
</section>
<section class="cartao">
<h2>Alunos associados</h2>
<div class="campo">
<label for="pa">Adicionar aluno (nome ou identificador)</label>
<input id="pa" v-model="pesquisa" type="search" @keydown.enter.prevent>
</div>
<p v-for="a in resultados" :key="a.identificador">
{{ a.nome }} ({{ a.identificador }}) - {{ a.turma?.designacao || 'sem turma' }}
<button type="button" class="texto" @click="adicionar(a)">Adicionar</button>
</p>
<p v-if="pesquisa.trim() && !resultados.length">Nenhum aluno encontrado.</p>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Turma</th>
<th scope="col">Acção</th>
</tr>
</thead>
<tbody>
<tr v-for="a in seleccionados" :key="a.identificador">
<td>{{ a.nome }}</td>
<td>{{ a.turma?.designacao || '-' }}</td>
<td><button type="button" class="texto" @click="remover(a)">Remover</button></td>
</tr>
<tr v-if="!seleccionados.length">
<td colspan="3">Nenhum aluno associado.</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="cartao">
<h2>Testemunhas e intervenientes</h2>
<p>Ainda não disponível.</p>
</section>
<button type="submit" :disabled="aGuardar">Guardar ocorrência</button>
</form>
</div>
</template>
