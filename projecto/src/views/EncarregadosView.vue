<script setup>
import { computed, onMounted, ref } from 'vue'
import { pedir } from '../api'

const mensagem = ref('')
const erro = ref('')
const aGuardar = ref(false)
const carregando = ref(true)
const encarregados = ref([])
const alunos = ref([])
const editarId = ref('')

const vazio = () => ({ nome: '', telefone: '', email: '', alunoId: '' })
const formulario = ref(vazio())

const pesquisa = ref('')
const filtrados = computed(() => {
  const t = pesquisa.value.trim().toLowerCase()
  const numero = t.replace(/\s+/g, '')
  return encarregados.value.filter(e => e.nome.toLowerCase().includes(t) || e.telefone.includes(numero))
})

async function carregar() {
  try {
    ;[encarregados.value, alunos.value] = await Promise.all([pedir('/encarregados'), pedir('/alunos')])
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
}

onMounted(carregar)

function editar(e) {
  mensagem.value = ''
  erro.value = ''
  editarId.value = e.id
  formulario.value = { nome: e.nome, telefone: e.telefone, email: e.email, alunoId: '' }
  window.scrollTo({ top: 0 })
}

function cancelar() {
  editarId.value = ''
  formulario.value = vazio()
}

async function guardar() {
  mensagem.value = ''
  erro.value = ''
  aGuardar.value = true

  try {
    const dados = await pedir('/encarregados' + (editarId.value ? '/' + editarId.value : ''), {
      method: editarId.value ? 'PUT' : 'POST',
      body: JSON.stringify(formulario.value)
    })
    mensagem.value = dados.mensagem
    cancelar()
    await carregar()
  } catch (e) {
    erro.value = e.message
  } finally {
    aGuardar.value = false
  }
}
</script>

<template>
<div>
<header>
<h1>Encarregados de educação</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<p v-if="erro" class="erro" role="alert">{{ erro }}</p>
<section class="cartao">
<h2>{{ editarId ? 'Editar encarregado' : 'Registar encarregado' }}</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c16">Nome completo *</label>
<input id="c16" v-model="formulario.nome" type="text" required>
</div>
<div class="campo">
<label for="c17">Telefone *</label>
<input id="c17" v-model="formulario.telefone" type="tel" placeholder="9XX XXX XXX" required>
</div>
<div class="campo">
<label for="c18">Email</label>
<input id="c18" v-model="formulario.email" type="email" placeholder="nome@exemplo.com">
</div>
<div class="campo">
<label for="c19">Associar ao aluno</label>
<select id="c19" v-model="formulario.alunoId">
<option value="">Seleccionar</option>
<option v-for="a in alunos" :key="a.identificador" :value="a.identificador">
{{ a.nome }} ({{ a.identificador }}){{ a.encarregado ? ' - já tem encarregado' : '' }}
</option>
</select>
</div>
<div class="largo">
<button type="submit" :disabled="aGuardar">{{ editarId ? 'Guardar alterações' : 'Guardar encarregado' }}</button>
<button v-if="editarId" type="button" class="texto" @click="cancelar">Cancelar</button>
</div>
</form>
</section>
<div class="campo">
<label for="q">Pesquisar por nome ou telefone</label>
<input id="q" v-model="pesquisa" type="search" placeholder="Escreva o nome ou o número">
</div>
<section class="cartao">
<h2>Encarregados registados</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Aluno</th>
<th scope="col">Telefone</th>
<th scope="col">Email</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr v-for="e in filtrados" :key="e.id">
<td>{{ e.nome }}</td>
<td>{{ e.alunos.map(a => a.nome).join(', ') || 'Sem aluno' }}</td>
<td>{{ e.telefone }}</td>
<td>{{ e.email || '-' }}</td>
<td>
<button type="button" class="texto" @click="editar(e)">Editar</button>
</td>
</tr>
<tr v-if="!filtrados.length">
<td colspan="5">{{ carregando ? 'A carregar…' : 'Nenhum encarregado encontrado.' }}</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
