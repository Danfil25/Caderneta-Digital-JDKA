<script setup>
import { computed, ref } from 'vue'
const alunos = [
  { id: '20244111', nome: 'Anselmo Ngola', turma: 'INF4' },
  { id: '20244112', nome: 'Daniel Filipe', turma: 'INF4' },
  { id: '20244113', nome: 'Jurelmo Botelho', turma: 'INF4' },
  { id: '20244114', nome: 'Kenny Marques', turma: 'CONT2' },
  
]
const pesquisa = ref('')
const filtrados = computed(() => {
  const t = pesquisa.value.trim().toLowerCase()
  return alunos.filter(a => (a.nome + ' ' + a.id).toLowerCase().includes(t))
})
</script>

<template>
<div>
<header>
<h1>Alunos</h1>
<RouterLink class="botao" to="/registar-aluno">Registar aluno</RouterLink>
</header>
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
<tr v-for="a in filtrados" :key="a.id">
<td>{{ a.id }}</td>
<td>{{ a.nome }}</td>
<td>{{ a.turma }}</td>
<td>
<RouterLink to="/perfil-aluno">Ver perfil</RouterLink>
</td>
</tr>
<tr v-if="!filtrados.length">
<td colspan="4">Nenhum aluno encontrado.</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
