<template>
<div>
<header>
<h1>Kenny Marques · 20244114</h1>
<RouterLink class="botao" to="/registar-aluno">Editar dados</RouterLink>
</header>
<section class="cartao">
<h2>Dados e encarregado</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Turma</th>
<th scope="col">Encarregado</th>
<th scope="col">Telefone</th>
<th scope="col">Associação</th>
</tr>
</thead>
<tbody>
<tr>
<td>CONT2</td>
<td>Pai Marques</td>
<td>9XX XXX XXX</td>
<td>
<RouterLink to="/encarregados">Alterar</RouterLink>
</td>
</tr>
</tbody>
</table>
</div>
</section>
<section class="cartao">
<h2>Histórico de ocorrências e medidas</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data</th>
<th scope="col">Ocorrência</th>
<th scope="col">Medida</th>
<th scope="col">Estado</th>
<th scope="col">Detalhes</th>
</tr>
</thead>
<tbody>
<tr>
<td>16/12/2026</td>
<td>Atraso repetido</td>
<td>Advertência</td>
<td>Cumprida</td>
<td>
<RouterLink to="/ocorrencias">Ver</RouterLink>
</td>
</tr>
<tr>
<td>03/11/2026</td>
<td>Conflito no pátio</td>
<td>Trabalho escolar</td>
<td>Pendente</td>
<td>
<RouterLink to="/ocorrencias">Ver</RouterLink>
</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
