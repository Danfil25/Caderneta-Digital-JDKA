<template>
<div>
<header>
<h1>Nova ocorrência</h1>
</header>
<section class="cartao">
<h2>Acontecimento</h2>
<div class="grelha">
<div class="campo">
<label for="c9">Data *</label>
<input id="c9" type="date" placeholder="" required>
</div>
<div class="campo">
<label for="c10">Local *</label>
<input id="c10" type="text" placeholder="" required>
</div>
<div class="campo largo">
<label for="c11">Descrição detalhada *</label>
<textarea id="c11" rows="3" placeholder="Descreva o que aconteceu" required>
</textarea>
</div>
</div>
</section>
<section class="cartao">
<h2>Alunos associados</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Turma</th>
<th scope="col">Acção</th>
</tr>
</thead>
<tbody>
<tr>
<td>Jurelmo Botelho</td>
<td>INF4</td>
<td>
<button type="button" class="texto">Remover</button>
</td>
</tr>
<tr>
<td>Kenny Marques</td>
<td>CONT2</td>
<td>
<button type="button" class="texto">Remover</button>
</td>
</tr>
</tbody>
</table>
</div>
<button type="button">+ Adicionar aluno</button>
</section>
<section class="cartao">
<h2>Testemunhas e intervenientes</h2>
<div class="rolar">
<table>
<thead>
<tr>
<th scope="col">Nome</th>
<th scope="col">Papel</th>
<th scope="col">Informação relevante</th>
</tr>
</thead>
<tbody>
<tr>
<td>Prof. António</td>
<td>Testemunha</td>
<td>Docente</td>
</tr>
<tr>
<td>Sr. José</td>
<td>Interveniente</td>
<td>Segurança</td>
</tr>
</tbody>
</table>
</div>
<button type="button">+ Adicionar pessoa</button>
</section>
<button type="button">Guardar ocorrência</button>
</div>
</template>
