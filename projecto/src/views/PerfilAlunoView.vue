<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { pedir } from '../api'

const route = useRoute()
const aluno = ref(null)
const erro = ref('')

const formatarData = data => data.split('-').reverse().join('/')

const encarregados = ref([])
const ocorrencias = ref([])
const encarregadoId = ref('')
const mensagem = ref('')
const erroAssociacao = ref('')
const aGuardar = ref(false)

const caminho = () => '/alunos/' + encodeURIComponent(route.params.identificador)

async function carregar() {
  aluno.value = await pedir(caminho())
  encarregadoId.value = aluno.value.encarregado?.id || ''
}

onMounted(async () => {
  try {
    await carregar()
    encarregados.value = await pedir('/encarregados')
    ocorrencias.value = await pedir('/ocorrencias?aluno=' + encodeURIComponent(route.params.identificador))
  } catch (e) {
    erro.value = e.message
  }
})

async function associar() {
  mensagem.value = ''
  erroAssociacao.value = ''
  aGuardar.value = true

  try {
    const dados = await pedir(caminho() + '/encarregado', {
      method: 'PUT',
      body: JSON.stringify({ encarregadoId: encarregadoId.value })
    })
    await carregar()
    mensagem.value = dados.mensagem
  } catch (e) {
    erroAssociacao.value = e.message
  } finally {
    aGuardar.value = false
  }
}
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
<p><strong>Sexo:</strong> {{ aluno.sexo || 'Não registado' }}</p>
<p><strong>Bilhete de identidade:</strong> {{ aluno.bi || 'Não registado' }}</p>
<p><strong>Telefone:</strong> {{ aluno.telefone || 'Não registado' }}</p>
<p><strong>Email:</strong> {{ aluno.email || 'Não registado' }}</p>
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
<section class="cartao">
<h2>Encarregado de educação</h2>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<p v-if="erroAssociacao" class="erro" role="alert">{{ erroAssociacao }}</p>
<template v-if="aluno.encarregado">
<p><strong>Nome:</strong> {{ aluno.encarregado.nome }}</p>
<p><strong>Telefone:</strong> {{ aluno.encarregado.telefone }}</p>
<p><strong>Email:</strong> {{ aluno.encarregado.email || 'Não registado' }}</p>
</template>
<p v-else>Este aluno não tem encarregado associado.</p>
<form class="grelha" @submit.prevent="associar">
<div class="campo">
<label for="enc">Associar encarregado</label>
<select id="enc" v-model="encarregadoId">
<option value="">Sem encarregado</option>
<option v-for="e in encarregados" :key="e.id" :value="e.id">{{ e.nome }} ({{ e.telefone }})</option>
</select>
</div>
<div class="largo">
<button type="submit" :disabled="aGuardar">Guardar associação</button>
</div>
</form>
<p><RouterLink to="/encarregados">Registar novo encarregado</RouterLink></p>
</section>
<section class="cartao">
<h2>Ocorrências</h2>
<p v-if="!ocorrencias.length">Este aluno não tem ocorrências registadas.</p>
<p v-for="o in ocorrencias" :key="o.id">
<RouterLink :to="'/ocorrencias/' + o.id">{{ formatarData(o.data) }} - {{ o.local }}</RouterLink>
</p>
</section>
</template>
</div>
</template>
