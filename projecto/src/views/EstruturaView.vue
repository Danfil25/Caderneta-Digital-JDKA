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

</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao separadores">
<input type="radio" name="sep" id="s0" class="oculto" checked>
<label for="s0">Turmas</label>
<div class="painel-sep">
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Turma</th>
<th scope="col">Curso</th>
<th scope="col">Classe</th>
<th scope="col">Turno</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>INF4</td>
<td>Informática</td>
<td>10.ª</td>
<td>Manhã</td>
<td>
<button type="button" class="texto">Editar</button> <button type="button" class="texto">Eliminar</button>
</td>
</tr>
<tr>
<td>CONT2</td>
<td>Contabilidade</td>
<td>11.ª</td>
<td>Tarde</td>
<td>
<button type="button" class="texto">Editar</button> <button type="button" class="texto">Eliminar</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<input type="radio" name="sep" id="s1" class="oculto">
<label for="s1">Turnos</label>
<div class="painel-sep">
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Turno</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>Manhã</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
<tr>
<td>Tarde</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<input type="radio" name="sep" id="s2" class="oculto">
<label for="s2">Cursos</label>
<div class="painel-sep">
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Curso</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>Informática</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
<tr>
<td>Contabilidade</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<input type="radio" name="sep" id="s3" class="oculto">
<label for="s3">Classes</label>
<div class="painel-sep">
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Classe</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>10.ª</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
<tr>
<td>11.ª</td>
<td>
<button type="button" class="texto">Editar</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>
<section class="cartao">
<h2>Novo registo</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c3">Tipo *</label>
<select id="c3" required>
<option value="">Seleccionar</option>
<option>Turma</option>
<option>Turno</option>
<option>Curso</option>
<option>Classe</option>
</select>
</div>
<div class="campo">
<label for="c4">Designação *</label>
<input id="c4" type="text" placeholder="" required>
</div>
<div class="largo">
<button type="submit">Guardar registo</button>
</div>
</form>
</section>
</div>
</template>
