<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { pedir } from '../api'

const route = useRoute()
const aluno = ref(null)
const erro = ref('')

const formatarData = data => data.split('-').reverse().join('/')

onMounted(async () => {
  try {
    aluno.value = await pedir('/alunos/' + encodeURIComponent(route.params.identificador))
  } catch (e) {
    erro.value = e.message
  }
})
</script>

<template>
<div>
<header>
<h1>{{ aluno ? aluno.nome : 'Perfil do aluno' }}</h1>
<RouterLink class="botao" to="/alunos">Voltar à lista</RouterLink>
</header>
<p v-if="erro" role="alert">{{ erro }}</p>
<p v-else-if="!aluno">A carregar…</p>
<template v-else>
<section class="cartao">
<h2>Dados do aluno</h2>
<p><strong>Identificador:</strong> {{ aluno.identificador }}</p>
<p><strong>Nome completo:</strong> {{ aluno.nome }}</p>
<p><strong>Data de nascimento:</strong> {{ formatarData(aluno.dataNascimento) }}</p>
</section>
<section class="cartao">
<h2>Turma</h2>
<template v-if="aluno.turma">
<p><strong>Turma:</strong> {{ aluno.turma.designacao }}</p>
<p><strong>Curso:</strong> {{ aluno.turma.curso }}</p>
<p><strong>Classe:</strong> {{ aluno.turma.classe }}</p>
<p><strong>Turno:</strong> {{ aluno.turma.turno }}</p>
</template>
<p v-else>Este aluno não tem turma associada.</p>
</section>
</template>
</div>
</template>
