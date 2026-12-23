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
  { path: '/painel', component: () => import('./views/PainelView.vue'), meta: { titulo: 'Painel', perfil: 'Coordenador' } },
  { path: '/perfil-aluno', component: () => import('./views/PerfilAlunoView.vue'), meta: { titulo: 'Ana Domingos · AL-0012', perfil: 'Coordenador' } },
  { path: '/registar-aluno', component: () => import('./views/RegistarAlunoView.vue'), meta: { titulo: 'Registar aluno', perfil: 'Coordenador' } },
  { path: '/relatorios', component: () => import('./views/RelatoriosView.vue'), meta: { titulo: 'Relatórios e indicadores', perfil: 'Director' } },
  { path: '/utilizadores', component: () => import('./views/UtilizadoresView.vue'), meta: { titulo: 'Utilizadores e permissões', perfil: 'Administrador' } },
]

export default createRouter({ history: createWebHashHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
