<script setup>
import { computed, onMounted, ref } from 'vue'
import { pedir } from '../api'

const ocorrencias = ref([])
const erro = ref('')
const carregando = ref(true)
const filtro = ref('')

const formatarData = data => data.split('-').reverse().join('/')

const filtradas = computed(() => {
  const t = filtro.value.trim().toLowerCase()
  return ocorrencias.value.filter(o =>
    [formatarData(o.data), o.local, ...o.alunos.map(a => a.turma)]
      .some(valor => valor.toLowerCase().includes(t)))
})

onMounted(async () => {
  try {
    ocorrencias.value = await pedir('/ocorrencias')
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
})
</script>

<template>
<div>
<header>
<h1>Ocorrências</h1>
<RouterLink class="botao" to="/nova-ocorrencia">Nova ocorrência</RouterLink>
</header>
<p v-if="erro" class="erro" role="alert">{{ erro }}</p>
<div class="campo">
<label for="f">Filtrar por data, turma ou local</label>
<input id="f" v-model="filtro" type="search" placeholder="Todas as ocorrências">
</div>
<section class="cartao">
<h2>Ocorrências registadas</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data</th>
<th scope="col">Local</th>
<th scope="col">Descrição</th>
<th scope="col">Alunos</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr v-for="o in filtradas" :key="o.id">
<td>{{ formatarData(o.data) }}</td>
<td>{{ o.local }}</td>
<td>{{ o.descricao.length > 60 ? o.descricao.slice(0, 60) + '…' : o.descricao }}</td>
<td>{{ o.alunos.length }}</td>
<td><RouterLink :to="'/ocorrencias/' + o.id">Ver</RouterLink></td>
</tr>
<tr v-if="!filtradas.length">
<td colspan="5">{{ carregando ? 'A carregar…' : 'Nenhuma ocorrência encontrada.' }}</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
