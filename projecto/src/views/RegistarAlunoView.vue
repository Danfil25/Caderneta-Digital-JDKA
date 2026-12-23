<script setup>
import { ref } from 'vue'
const mensagem = ref('')
const mostrarEncarregado = ref(false)
function guardar(e) {
  mensagem.value = 'Formulário validado. Os dados ainda não são guardados.'
  e.target.reset()
}
</script>

<template>
<div>
<header>
<h1>Registar aluno</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao">
<h2>Dados do aluno</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c5">Identificador *</label>
<input id="c5" type="text" placeholder="AL-0000" required>
</div>
<div class="campo">
<label for="c6">Nome completo *</label>
<input id="c6" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c7">Data de nascimento *</label>
<input id="c7" type="date" placeholder="" required>
</div>
<div class="campo">
<label for="c8">Turma *</label>
<select id="c8" required>
<option value="">Seleccionar</option>
<option>INF4</option>
<option>CONT2</option>
</select>
</div>
<div class="largo">
<button type="submit">Guardar aluno</button>
</div>
</form>
</section>
<button type="button" @click="mostrarEncarregado = !mostrarEncarregado">
  {{ mostrarEncarregado ? 'Fechar encarregado' : '+ Adicionar encarregado' }}
</button>

<section v-show="mostrarEncarregado" class="cartao" style="margin-top: 20px">
  <h2>Encarregado de educação</h2>
  <form class="grelha" @submit.prevent="guardar">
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
