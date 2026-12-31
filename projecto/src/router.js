
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/alunos', component: () => import('./views/AlunosView.vue'), meta: { titulo: 'Alunos', perfil: 'Coordenador' } },
  { path: '/comunicacao', component: () => import('./views/ComunicacaoView.vue'), meta: { titulo: 'Comunicação', perfil: 'Coordenador' } },
  { path: '/encarregados', component: () => import('./views/EncarregadosView.vue'), meta: { titulo: 'Encarregados de educação', perfil: 'Coordenador' } },
  { path: '/estrutura', component: () => import('./views/EstruturaView.vue'), meta: { titulo: 'Turnos, cursos, classes e turmas', perfil: 'Coordenador' } },
  { path: '/', component: () => import('./views/IndexView.vue'), meta: { titulo: 'Iniciar sessão', perfil: '' } },
  { path: '/medidas', component: () => import('./views/MedidasView.vue'), meta: { titulo: 'Medidas disciplinares', perfil: 'Coordenador' } },
  { path: '/nova-ocorrencia', component: () => import('./views/NovaOcorrenciaView.vue'), meta: { titulo: 'Nova ocorrência', perfil: 'Coordenador' } },
  { path: '/ocorrencias', component: () => import('./views/OcorrenciasView.vue'), meta: { titulo: 'Ocorrências', perfil: 'Coordenador' } },
  { path: '/ocorrencias/:id', component: () => import('./views/OcorrenciaView.vue'), meta: { titulo: 'Detalhes da ocorrência', perfil: 'Coordenador' } },
  { path: '/painel', component: () => import('./views/PainelView.vue'), meta: { titulo: 'Painel', perfil: 'Coordenador' } },
  { path: '/perfil-aluno', redirect: '/alunos' },
  { path: '/perfil-aluno/:identificador', component: () => import('./views/PerfilAlunoView.vue'), meta: { titulo: 'Perfil do aluno', perfil: 'Coordenador' } },
  { path: '/registar-aluno', component: () => import('./views/RegistarAlunoView.vue'), meta: { titulo: 'Registar aluno', perfil: 'Coordenador' } },
  { path: '/relatorios', component: () => import('./views/RelatoriosView.vue'), meta: { titulo: 'Relatórios e indicadores', perfil: 'Director' } },
  { path: '/utilizadores', component: () => import('./views/UtilizadoresView.vue'), meta: { titulo: 'Utilizadores e permissões', perfil: 'Administrador' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

// Protecção das páginas
router.beforeEach((to) => {
  const token = sessionStorage.getItem('token')
  const utilizadorGuardado = sessionStorage.getItem('utilizador')

  // Verificar se existe uma sessão
  if (to.path !== '/' && (!token || !utilizadorGuardado)) {
    return '/'
  }

  // Ler os dados do utilizador
  let utilizador = null

  if (utilizadorGuardado) {
    try {
      utilizador = JSON.parse(utilizadorGuardado)
    } catch {
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('utilizador')
      return '/'
    }
  }

  // Impedir acesso a páginas de outro perfil
 // Encaminhar o utilizador para a página do seu perfil
if (to.meta.perfil && to.meta.perfil !== utilizador?.perfil) {

  const paginasPorPerfil = {
    Coordenador: '/painel',
    Director: '/relatorios',
    Administrador: '/utilizadores'
  }

  return paginasPorPerfil[utilizador?.perfil] || '/'
}
  return true
})

export default router
