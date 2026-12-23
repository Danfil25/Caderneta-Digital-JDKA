<template>
<div>
<header>
<h1>Painel</h1>
<RouterLink class="botao" to="/nova-ocorrencia">Nova ocorrência</RouterLink>
</header>
<ul class="numeros">
<li>
<strong>842</strong>Alunos</li>
<li>
<strong>17</strong>Ocorrências este mês</li>
<li>
<strong>6</strong>Medidas pendentes</li>
<li>
<strong>4</strong>Reuniões agendadas</li>
</ul>
<section class="cartao">
<h2>Ocorrências recentes</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Data</th>
<th scope="col">Local</th>
<th scope="col">Alunos</th>
<th scope="col">Estado</th>
</tr>
</thead>
<tbody>
<tr>
<td>18/12/2026</td>
<td>Pátio</td>
<td>3</td>
<td>Em análise</td>
</tr>
<tr>
<td>16/12/2026</td>
<td>Sala 12</td>
<td>1</td>
<td>Concluída</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</template>
