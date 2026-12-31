<script setup>
import { computed, onMounted, ref } from 'vue'
import { pedir } from '../api'
const alunos = ref([])
const erro = ref('')
const carregando = ref(true)

onMounted(async () => {
  try {
    alunos.value = await pedir('/alunos')
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
})

const pesquisa = ref('')
const filtrados = computed(() => {
  const t = pesquisa.value.trim().toLowerCase()
  return alunos.value.filter(a => (a.nome + ' ' + a.identificador).toLowerCase().includes(t))
})
</script>

<template>
<div>
<header>
<h1>Alunos</h1>
<RouterLink class="botao" to="/registar-aluno">Registar aluno</RouterLink>
</header>
<p v-if="erro" role="alert">{{ erro }}</p>
<div class="campo">
<label for="q">Pesquisar por nome ou identificador</label>
<input id="q" type="search" v-model="pesquisa" placeholder="Escreva o nome ou o número">
</div>
<section class="cartao">
<h2>Alunos registados</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Identificador</th>
<th scope="col">Nome</th>
<th scope="col">Turma</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr v-for="a in filtrados" :key="a.identificador">
<td>{{ a.identificador }}</td>
<td>{{ a.nome }}</td>
<td>{{ a.turma?.designacao || 'Sem turma' }}</td>
<td>
<RouterLink :to="'/perfil-aluno/' + a.identificador">Ver perfil</RouterLink>
</td>
</tr>
<tr v-if="!filtrados.length">
<td colspan="4">{{ carregando ? 'A carregar…' : 'Nenhum aluno encontrado.' }}</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
