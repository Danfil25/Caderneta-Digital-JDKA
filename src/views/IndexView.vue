<template>
<div>
<main class="entrada">
<section class="cartao">
<h1>Caderneta Digital</h1>
<p>Coordenador de turno</p>
<form class="grelha" @submit.prevent="$router.push('/painel')">
<div class="campo largo">
<label for="c1">Nome de utilizador *</label>
<input id="c1" type="text" placeholder="ex.: m.silva" required>
</div>
<div class="campo largo">
<label for="c2">Palavra-passe *</label>
<input id="c2" type="password" placeholder="" required>
</div>
<div class="largo">
<button type="submit">Iniciar sessão</button>
</div>
</form>
</section>
</main>
</div>
</template>
