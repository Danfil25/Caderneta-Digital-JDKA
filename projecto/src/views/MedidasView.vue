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
<h1>Medidas disciplinares</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao">
<h2>Registar medida</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c12">Ocorrência *</label>
<select id="c12" required>
<option value="">Seleccionar</option>
<option>18/12/2026 · Pátio</option>
<option>16/12/2026 · Sala 12</option>
</select>
</div>
<div class="campo">
<label for="c13">Aluno *</label>
<select id="c13" required>
<option value="">Seleccionar</option>
<option>Jurelmo Botelho</option>
<option>Kenny Marques</option>
<option>Daniel Filipe</option>
</select>
</div>
<div class="campo">
<label for="c14">Medida aplicada *</label>
<input id="c14" type="text" placeholder="Descreva a medida" required>
</div>
<div class="campo">
<label for="c15">Data de aplicação *</label>
<input id="c15" type="date" placeholder="" required>
</div>
<div class="largo">
<button type="submit">Guardar medida</button>
</div>
</form>
</section>
<section class="cartao">
<h2>Cumprimento</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Aluno</th>
<th scope="col">Medida</th>
<th scope="col">Estado</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>Jurelmo Botelho</td>
<td>Trabalho escolar</td>
<td>Pendente</td>
<td>
<button type="button" class="texto">Marcar cumprida</button>
</td>
</tr>
<tr>
<td>Kenny Marques</td>
<td>Advertência</td>
<td>Cumprida</td>
<td>
<RouterLink to="/perfil-aluno">Ver</RouterLink>
</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
