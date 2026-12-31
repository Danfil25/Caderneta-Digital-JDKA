<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { pedir } from '../api'

const route = useRoute()
const ocorrencia = ref(null)
const erro = ref('')

const formatarData = data => data.split('-').reverse().join('/')

onMounted(async () => {
  try {
    ocorrencia.value = await pedir('/ocorrencias/' + encodeURIComponent(route.params.id))
  } catch (e) {
    erro.value = e.message
  }
})
</script>

<template>
<div>
<header>
<h1>Detalhes da ocorrência</h1>
<RouterLink class="botao" to="/ocorrencias">Voltar à lista</RouterLink>
</header>
<p v-if="erro" class="erro" role="alert">{{ erro }}</p>
<p v-else-if="!ocorrencia">A carregar…</p>
<template v-else>
<section class="cartao">
<h2>Acontecimento</h2>
<p><strong>Data:</strong> {{ formatarData(ocorrencia.data) }}</p>
<p><strong>Local:</strong> {{ ocorrencia.local }}</p>
<p style="white-space: pre-wrap"><strong>Descrição:</strong> {{ ocorrencia.descricao }}</p>
</section>
<section class="cartao">
<h2>Alunos associados</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Turma</th>
</tr>
</thead>
<tbody>
<tr v-for="a in ocorrencia.alunos" :key="a.identificador">
<td><RouterLink :to="'/perfil-aluno/' + encodeURIComponent(a.identificador)">{{ a.nome }}</RouterLink></td>
<td>{{ a.turma || '-' }}</td>
</tr>
</tbody>
</table>
</div>
</section>
</template>
</div>
</template>
