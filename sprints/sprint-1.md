# Sprint-1.md

**Projecto:** Caderneta Digital do Coordenador de Turno; 

**Equipa:** 
- Anselmo Ngola
- Daniel Filipe
- Jurelmo Botelho
- Keny Marques

**Repositório:** https://github.com/Danfil25/Caderneta-Digital-JDKA/tree/main

**Quadro Kanban:** https://github.com/users/Danfil25/projects/1/views/1

---

## 1. Identificação da Sprint

| Campo | Valor |
|---|---|
| Sprint | Sprint 1 |
| Duração simulada | Semanas 1 e 2 |
| Duração real | 4 dias (20, 21, 22 e 23 de Dezembro de 2026) |
| Objectivo da Sprint | Preparar a base do projecto e entregar o primeiro incremento funcional: repositório estruturado, requisitos iniciais, protótipo da interface e autenticação por palavra-passe com acesso por perfil. |
| Definição de Pronto (DoD) | Código integrado na branch `develop`; aplicação executa localmente; testes manuais registados; revisão de código feita por pelo menos um colega; issue movida para "Done" no quadro Kanban; etiqueta Git `sprint-1` no último commit. |


---

## 2. Planeamento da Sprint

**Data:** 19 de Dezembro de 2026

**Participantes:** 
- Anselmo Ngola
- Daniel Filipe
- Jurelmo Botelho
- Keny Marques

**Duração da reunião:** [ex.: 30 min]
**Via:** Google Meet 

### Objectivo da Sprint
Preparar a base do projecto e entregar o primeiro incremento funcional: repositório estruturado, requisitos iniciais, protótipo da interface e autenticação por palavra-passe com acesso por perfil.

### Decisões tomadas no planeamento
1. **Linguagem, framework e armazenamento:** Vue e Node.js, armazenamento dos dados via file Json
2. **Perfis de utilizador identificados a partir dos pedidos e cenários:** Coordenador de turno, Director, Admin do sistema.
3. **Adaptação dos eventos Scrum:** reunião diária; planeamento curto; revisão e retrospectiva na mesma sessão, com propósitos separados.
4. **Ferramentas adicionais:** Figma para protótipo, Vitest para testes, Plataformas para reunião online (Google Meet, Whatsapp)
5. **Estratégia de ramos:** `main` - para código principal; ramos por issue (`feat/…`, `docs/…`, `fix/…`); Pull Requests obrigatórios com pelo menos 1 revisão.
### Capacidade da Sprint

| Membro | Disponibilidade estimada (horas) | Observações |
|---|---|---|
| Daniel Filipe | 8 | 2h/dia (configuração inicial, docs e quadro) |
| Keny Marques | 8 | 2h/dia (requisitos e autenticação) |
| Jurelmo Botelho | 6 | 1h30/dia (diagrama de casos de uso e README) |
| Anselmo Ngola | 6 | 1h30/dia (protótipo da interface) |

---

## 3. Issues seleccionadas para a Sprint

| # | Título | Tipo | Responsável | Estimativa | Estado inicial |
|---|---|---|---|---|---|
| 1 | Criar repositório GitHub e estrutura de pastas | Chore | Daniel Filipe | 1 | Feito |
| 2 | Redigir `processo.md` | Docs | Daniel Filipe | 2 | Feito |
| 3 | Levantar actores, perfis e requisitos iniciais | Docs | Jurelmo Botelho | 2 | Feito |
| 4 | Diagrama de casos de uso (versão inicial) | Docs | Keny Marques  | 2 | A fazer |
| 5 | Protótipo da interface (ecrãs de login, turmas, ocorrências) | Design | Anselmo Ngola | 3 | Em revisão |
| 6 | Autenticação por palavra-passe com acesso por perfil | Feature | Keny Marques | 3 | A fazer |
| 7 | Configurar GitHub Projects e vistas (Lista do produto, Sprint actual) | Chore | Daniel Filipe | 1 | Feito |
| 8 | README com documentação técnica inicial | Docs | Jurelmo Botelho | 1 | A fazer |

**Total de pontos estimados:** 15 pontos (1 + 2 + 2 + 2 + 3 + 3 + 1 + 1)
**Capacidade da Sprint:** 28 horas (8 + 8 + 6 + 6)

---

## 4. Registos diários (Daily Scrum)


### Dia 1 — 20 de Dezembro de 2026 (Semana simulada 1)

**Objectivo do dia:** Arranque do repositório, planeamento concluído, primeiras issues criadas.


- **Anselmo Ngola:**  Iniciei o estudo das tecnologias Vue.js e Node.js, procurando compreender as suas funcionalidades e a sua aplicação no desenvolvimento da Caderneta Digital. Analisei a estrutura necessária para a implementação da interface do utilizador.

- **Daniel Filipe:** Li o Scrum Guide 2020 e o Kanban Guide. Criei a estrutura básica das pastas no repositório. Faltou a configuração do Kanban no gitHub projects: Impedimento: Entendimento da funcionalidade do gitHub projects. 

- **Jurelmo Botelho:** Li o Scrum Guide 2020 e o Kanban Guide. Vou apoiar o levantamento de actores e perfis. Impedimento: Entendimento da matéria de requisitos e diagrama UML .
- **Keny Marques:** Iniciei o estudo dos conceitos de autenticação e controlo de acesso por perfil. Procurei compreender os requisitos necessários para implementar o sistema de login e preparar a implementação.

---

### Dia 2 — 21 de Dezembro de 2026 (Semana simulada 1)

**Objectivo do dia:** `processo.md` em progresso; requisitos iniciais esboçados.


- **Anselmo Ngola:** Dei continuidade ao estudo do Vue.js e comecei a desenvolver as primeiras telas da aplicação, definindo a organização visual dos elementos e a estrutura dos componentes da interface.

- **Daniel Filipe:** Li a documentação do gitHub projects. Criei o quadro Kanban e as outras views.

- **Jurelmo Botelho:** Estudei sobre levantamento de Requisitos e Diagrama UML. Fiz um documento com estes requisitos. Dúvida: confirmar se esse documento deve estar no github.

- **Keny Marques:** Continuei a estudar os mecanismos de autenticação em aplicações web, com foco na utilização de palavras-passe, validação de utilizadores e controlo de permissões. 



---

### Dia 3 — 22 de Dezembro de 2026 (Semana simulada 2)

**Objectivo do dia:** Casos de uso iniciais e autenticação em desenvolvimento.


- **Anselmo Ngola:** Continuei o desenvolvimento do Front-end, implementando as diferentes telas da aplicação e trabalhando na integração entre elas, incluindo os elementos de navegação e interação.

- **Daniel Filipe:** Adicionei as principais issues (MVP) ao quadro do Kanban e adicionei os colaboradores.

- **Jurelmo Botelho:** Terminei e Revisei os requisitos.

- **Keny Marques:** Dei continuidade à preparação técnica da implementação, estudando a integração entre Vue.js e Node.js, a utilização de tokens JWT e a organização das rotas de autenticação.

---

### Dia 4 — 23 de Dezembro de 2026 (Semana simulada 2)

**Objectivo do dia:** Fechar a Sprint com incremento funcional e revisão.


- **Anselmo Ngola:** Finalizei e aperfeiçoei a implementação das telas do Front-end, estabelecendo a navegação entre as diferentes secções e tornando os elementos interativos, como botões e outros controlos da interface. Realizei ajustes visuais e funcionais no layout da aplicação.

- **Daniel Filipe:** Revisei as permissões dos membros quanto ao quadro no gitHub projects.

- **Jurelmo Botelho:** Comecei a redigir o documento da Sprint-1. Revisei os trabalhos em progresso da Sprint 1 e Redigi o doc README.

- **Keny Marques:** Implementei o sistema de autenticação com palavras-passe protegidas por hash e tokens JWT, integrei a autenticação no backend, implementei a protecção das rotas e a identificação dos perfis de utilizador. Desenvolvi também a listagem e o cadastro de utilizadores para o Administrador

**PRs abertos/revistos hoje:** https://github.com/users/Danfil25/projects/1/views/1?pane=issue&itemId=352542177 e https://github.com/users/Danfil25/projects/1/views/1?pane=issue&itemId=353961875
**Issues movidas no quadro:** #0 → Em revisão; #1 → Em revisão;

---



## 5. Revisão da Sprint

**Data:** 23 de Dezembro de 2026

**Participantes:** 
- Anselmo Ngola
- Daniel Filipe
- Jurelmo Botelho
- Keny Marques


Tivemos uma reunião entre os elementos do Team para por meio de uma apresentação vermos o quê foi feito desde o início até o final da Sprint. 

### O que foi demonstrado
1. Aplicação a executar localmente com ecrã de login.
2. Autenticação por palavra-passe com 3 perfis (Coordenador, Admin, Director) e redireccionamento conforme o perfil.
3. Protótipo da interface: ecrãs de turmas, alunos e ocorrências.

### Incremento entregue
- Issues concluídas: #0, #1.
---

## 6. Retrospectiva da Sprint

**Data:** 23 de Dezembro de 2026
**Formato:** Start / Stop / Continue

### O que correu bem (Continue)
- Planeamento curto e objectivo claro; PRs pequenos e revistos no próprio dia
- `processo.md` criado cedo, servindo de acordo de trabalho.

### O que correu mal (Stop)
- Dúvidas sobre actores/perfis bloquearam parte da análise; faltou confirmar cedo com o docente
- Dúvidas sobre uso das ferraments github (na parte de quadros kanbam e issues)
- Dificuldade no entendimento do próprio enunciado - o que nos fez atrasar
- Estimativas iniciais subestimaram o esforço da autenticação.

### O que melhorar na Sprint 2 (Start)
- Registar dúvidas no WhatsApp no primeiro dia da sprint, com captura e contexto.
- Dividir PRs maiores em PRs mais pequenos para revisão mais rápida.
- Confirmar perfis de utilizador antes de iniciar o desenvolvimento.

---

## 7. Revisão de código realizada por cada membro

| Revisor | PR revisto | Autor do PR | Comentários / decisão | Data |
|---|---|---|---|---|
| Jurelmo Botelho | PR da Autenticação| Jurelmo Botelho | Login meio seco, é preciso mostrar sms de erros mais bem preparadas e exigir senhas fortes | 23/12/2026|
| Jurelmo Botelho | PR do Desenho das Telas Iniciais | Jurelmo Botelho| "Falta lib de notificação, e as telas estão muito brancas." — Correção agendada para próximas Sprints | 23/12/2026 |

---

## 8. Medidas de fluxo do Kanban

| Medida | Valor | Como foi calculado |
|---|---|---|
| **WIP** | 3 | issues no estado "In progress" num mesmo dia |
| **Throughput** | 2 | número de issues concluídas durante a Sprint |


### O que a equipa pretende melhorar na Sprint 2
1. Reduzir a Work Item Age máxima para 2 dias, revendo PRs no próprio dia.
2. Aumentar o Throughput de código em relação a documentação.

---

## 9. Uso de inteligência artificial nesta Sprint

| Ferramenta | Finalidade | Parte do trabalho | Verificação nas fontes oficiais |
|---|---|---|---|
| ChatGPT | Corrigir erros nas regras de autenticação | Autenticação Por perfis  | Confirmado nos docs de JWT, Node.js + Express |
| Claude | Auxiliar no desenho do site e no uso dos componentes vue | Desenho do Layout | Confirmado na documentação do vue -https://vuejs.org/  |


