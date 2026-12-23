<script setup>
import { useRoute } from 'vue-router'
import LayoutApp from './components/LayoutApp.vue'
const route = useRoute()
</script>

<template>
  <LayoutApp v-if="route.meta.perfil"><RouterView :key="route.path" /></LayoutApp>
  <RouterView v-else />
</template>
