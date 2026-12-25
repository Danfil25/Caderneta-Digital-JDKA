<template>
<div>
<header>
<h1>Ocorrências</h1>
<RouterLink class="botao" to="/nova-ocorrencia">Nova ocorrência</RouterLink>
</header>
<div class="campo">
<label for="f">Filtrar por data, turma ou local</label>
<input id="f" type="search" placeholder="Todas as ocorrências">
</div>
<section class="cartao">
<h2>Ocorrências registadas</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data</th>
<th scope="col">Local</th>
<th scope="col">Descrição</th>
<th scope="col">Alunos</th>
<th scope="col">Acções</th>
</tr>
</thead>
<tbody>
<tr>
<td>18/12/2026</td>
<td>Pátio</td>
<td>Conflito entre alunos</td>
<td>3</td>
<td>
<RouterLink to="/nova-ocorrencia">Ver</RouterLink>
</td>
</tr>
<tr>
<td>16/12/2026</td>
<td>Sala 12</td>
<td>Atraso repetido</td>
<td>1</td>
<td>
<RouterLink to="/nova-ocorrencia">Ver</RouterLink>
</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
