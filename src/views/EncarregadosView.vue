<script setup>
import { ref } from 'vue'
const mensagem = ref('')
function guardar(e) {
  mensagem.value = 'Formulário validado. Os dados ainda não são guardados.'
  e.target.reset()
}
</script>

<template>
<div>
<header>
<h1>Encarregados de educação</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao">
<h2>Registar encarregado</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c16">Nome completo *</label>
<input id="c16" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c17">Telefone *</label>
<input id="c17" type="tel" placeholder="9XX XXX XXX" required>
</div>
<div class="campo">
<label for="c18">Email</label>
<input id="c18" type="email" placeholder="nome@exemplo.com">
</div>
<div class="campo">
<label for="c19">Associar ao aluno</label>
<select id="c19">
<option value="">Seleccionar</option>
<option>Anselmo Ngola</option>
<option>Daniel Filipe</option>
<option>Kenny  Marques</option>
</select>
</div>
<div class="largo">
<button type="submit">Guardar encarregado</button>
</div>
</form>
</section>
<section class="cartao">
<h2>Encarregados registados</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Aluno</th>
<th scope="col">Telefone</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>Sergio Ngola</td>
<td>Anselmo Ngola</td>
<td>9XX XXX XXX</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
