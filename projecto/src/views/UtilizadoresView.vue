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
<h1>Utilizadores e permissões</h1>
</header>
<p v-if="mensagem" class="aviso" role="status">{{ mensagem }}</p>
<section class="cartao">
<h2>Utilizadores</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Perfil</th>
<th scope="col">Estado</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>M. Silva</td>
<td>Coordenador</td>
<td>Activo</td>
<td>
<button type="button" class="texto">Editar</button> <button type="button" class="texto">Desactivar</button>
</td>
</tr>
<tr>
<td>J. Costa</td>
<td>Director</td>
<td>Inactivo</td>
<td>
<button type="button" class="texto">Editar</button> <button type="button" class="texto">Activar</button>
</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="cartao">
<h2>Criar utilizador</h2>
<form class="grelha" @submit.prevent="guardar">
<div class="campo">
<label for="c28">Nome completo *</label>
<input id="c28" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c29">Nome de utilizador *</label>
<input id="c29" type="text" placeholder="" required>
</div>
<div class="campo">
<label for="c30">Perfil de acesso *</label>
<select id="c30" required>
<option value="">Seleccionar</option>
<option>Coordenador</option>
<option>Director</option>
<option>Administrador</option>
</select>
</div>
<div class="campo">
<label for="c31">Palavra-passe temporária *</label>
<input id="c31" type="password" placeholder="" required>
</div>
<div class="largo">
<button type="submit">Guardar utilizador</button>
</div>
</form>
</section>
</div>
</template>
