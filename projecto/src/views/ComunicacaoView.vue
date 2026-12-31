<script setup>
import { ref } from 'vue'
const mensagem = ref('')
function guardar(e) {
  mensagem.value = 'Formulário validado. Os dados ainda não são guardados.'
  e.target.reset()
}
const irParaContacto = () => document.getElementById('contacto').scrollIntoView()
</script>

<template>
<div>
<header>
<h1>Comunicação</h1>
<button type="button" @click="irParaContacto">Novo contacto</button>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao">
<h2>Agendar reunião</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c20">Encarregado *</label>
<select id="c20" required>
<option value="">Seleccionar</option>
<option>Judson Paiva</option>
<option>Valeriano Messele</option>
</select>
</div>
<div class="campo">
<label for="c21">Data e hora *</label>
<input id="c21" type="datetime-local" placeholder="" required>
</div>
<div class="campo">
<label for="c22">Assunto *</label>
<input id="c22" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c23">Lembrete</label>
<select id="c23">
<option value="">Seleccionar</option>
<option>1 dia antes</option>
<option>1 hora antes</option>
</select>
</div>
<div class="largo">
<button type="submit">Agendar reunião</button>
</div>
</form>
</section>
<div id="contacto">
<section class="cartao">
<h2>Registar contacto</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c24">Encarregado *</label>
<select id="c24" required>
<option value="">Seleccionar</option>
<option>Judson Paiva</option>
<option>Valeriano Messele</option>
</select>
</div>
<div class="campo">
<label for="c25">Data *</label>
<input id="c25" type="date" placeholder="" required>
</div>
<div class="campo">
<label for="c26">Meio de contacto *</label>
<select id="c26" required>
<option value="">Seleccionar</option>
<option>Telefone</option>
<option>Email</option>
<option>Presencial</option>
</select>
</div>
<div class="campo">
<label for="c27">Assunto ou resultado *</label>
<textarea id="c27" rows="3" placeholder="" required>
</textarea>
</div>
<div class="largo">
<button type="submit">Guardar contacto</button>
</div>
</form>
</section>
</div>
<section class="cartao">
<h2>Reuniões agendadas</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data e hora</th>
<th scope="col">Encarregado</th>
<th scope="col">Assunto</th>
<th scope="col">Lembrete</th>
</tr>
</thead>
<tbody>
<tr>
<td>22/01/2027 · 10:00</td>
<td>Judson Paiva</td>
<td>Acompanhamento escolar</td>
<td>1 dia antes</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="cartao">
<h2>Histórico de contactos</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data</th>
<th scope="col">Encarregado</th>
<th scope="col">Meio</th>
<th scope="col">Resultado</th>
</tr>
</thead>
<tbody>
<tr>
<td>17/12/2026</td>
<td>Valeriano Messele</td>
<td>Telefone</td>
<td>Confirmou presença</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="cartao">
<h2>Notificações</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Destinatário</th>
<th scope="col">Assunto</th>
<th scope="col">Estado</th>
</tr>
</thead>
<tbody>
<tr>
<td>João Costa</td>
<td>Lembrete de reunião</td>
<td>Por enviar</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
