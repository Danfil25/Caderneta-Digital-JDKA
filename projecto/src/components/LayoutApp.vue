
<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const menus = {
  Coordenador: [['painel','Painel'],['estrutura','Estrutura escolar'],['alunos','Alunos'],['encarregados','Encarregados'],['ocorrencias','Ocorrências'],['medidas','Medidas'],['comunicacao','Comunicação']],
  Director: [['relatorios','Relatórios']],
  Administrador: [['utilizadores','Utilizadores']],
}

const route = useRoute()
const router = useRouter()

const aberto = ref(false)

const itens = computed(() => menus[route.meta.perfil])

watch(() => route.path, () => (aberto.value = false))

function terminarSessao() {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('utilizador')
  router.push('/')
}
</script>

<template>
  <div class="app">
    <aside>
      <p class="marca">Caderneta Digital</p>
      <p class="perfil">Perfil: {{ route.meta.perfil }}</p>

      <button
        class="hamburguer"
        type="button"
        :aria-expanded="aberto"
        @click="aberto = !aberto"
      >
        ☰ Menu
      </button>

      <nav :class="{ aberto }" aria-label="Principal">
        <RouterLink
          v-for="[rota, texto] in itens"
          :key="rota"
          :to="'/' + rota"
        >
          {{ texto }}
        </RouterLink>

        <a href="#" @click.prevent="terminarSessao">
          Terminar sessão
        </a>
      </nav>
    </aside>

    <main>
      <slot />
    </main>
  </div>
</template>
