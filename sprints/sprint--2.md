# Sprint-2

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
| Sprint | Sprint 2 |
| Duração simulada | Semanas 3 e 4 |
| Duração real | 4 dias (24, 25, 26 e 27 de Dezembro de 2026) |
| Objectivo da Sprint | Construir o módulo de Estrutura escolar - gerenciar turno, cursos, classes e turmas, bem como gerenciar Alunos - registo e Pesquisa|
| Definição de Pronto (DoD) | Código integrado na branch `develop`; aplicação executa localmente; testes manuais registados; revisão de código feita por pelo menos um colega; issue movida para "Done" no quadro Kanban; etiqueta Git `sprint-2` no último commit. |


---

## 2. Planeamento da Sprint

**Data:** 24 de Dezembro de 2026

**Participantes:** 
- Anselmo Ngola
- Daniel Filipe
- Jurelmo Botelho
- Keny Marques

**Duração da reunião:** [ex.: 20 min]
**Via:** Google Meet 

### Objectivo da Sprint
Construir o módulo de Estrutura escolar - gerenciar turno, cursos, classes e turmas, bem como gerenciar Alunos - registo e Pesquisa

### Decisões tomadas no planeamento
1. **Partes Importantes de uma Estrutura Escolar:** turma, turno, sala, período.
2. **Perfis de utilizador resposnável por este módulo:** Coordenador de turno.
3. **Adaptação dos eventos Scrum:** reunião diária; planeamento curto; revisão e retrospectiva na mesma sessão, com propósitos separados.
4. **Ferramentas Usadas:** Git, GitHub, VScode
5. **Estratégia de branches:** `develop` - para código terminado; ramos por issue (`feat/gestao-alunos`, `feature/gestao-estrutura-escolar`,); Pull Requests obrigatórios com pelo menos 1 revisão.

### Capacidade da Sprint

| Membro | Disponibilidade estimada (horas) | Observações |
|---|---|---|
| Daniel Filipe | 6 | Dirigir a ideia principal do módulo nas reuniões da Sprint |
| Keny Marques | 8 | Desenvolvimento do feature/gestao-estrutura-escolar |
| Jurelmo Botelho | 6 | Revisão e testes das issues abertas, Merge com a develop|
| Anselmo Ngola | 8 | Desenvolvimento do feature/gestao-alunos |

---

## 3. Issues seleccionadas para a Sprint

| # | Título | Tipo | Responsável | Pontos | Estado inicial |
|---|---|---|---|---|---|
| 1 | Gestão de turnos, cursos, classes e turmas | Dev | Keny Marques | 3 | Feito |
| 2 | Redigir `sprint-2` | Docs | Jurelmo Botelho | 1 | Feito |
| 3 | Review das Issues, Pull Requests e Merges | Dev | Jurelmo Botelho | 2 | Feito |
| 4 | Registo e Consulta de Alunos | Dev | Anselmo Ngola  | 3 | Feito |
| 5 | Ajuste do README | Docs | Jurelmo Botelho | 1 | Feito |

**Total de pontos estimados:** 10 pontos 
---

## 4. Registos diários (Daily Scrum)


### Dia 1 — 24 de Dezembro de 2026 (Semana simulada 3)

**Objectivo do dia:** Decisões relacionadas aos próximos módulos: o que fazer, como fazer, o que é importante nessa fase.

- **Daniel Filipe:** Fui o Responsável por esta fase.  

- **Anselmo Ngola:**  Participei da reunião do planeamento das decisões.

- **Jurelmo Botelho:** Participei do plano de decisões. 

- **Keny Marques:** Participei da reunião do planeamento da fase em questão.

---

### Dia 2 — 26 de Dezembro de 2026 (Semana simulada 3)

**Objectivo do dia:** Começo do Desenvolvimento da Estrutura Escolar - gestão de turnos, turmas, classes e cursos.

- **Anselmo Ngola:** Em modo espera

- **Daniel Filipe:**  Em espera

- **Jurelmo Botelho:** Em espera

- **Keny Marques:** Nesta fase tive como tarefa  o desenvolvimento da restrutura escolar do projecto, envolvendo gestão de turmas, turnos, salas e cursos. Para tal, uma vez mapeadas os elementos a seguir e o plano técnico, baixei a actualização do trabalho feito pelos meus colegas e comecei a desenvolver cada parte do código cdo novo módulo com muita atenção e testando de forma iterativa. 

---

### Dia 3 — 27 de Dezembro de 2026 (Semana simulada 4)

**Objectivo do dia:** Começo do Desenvolvimento da Gestão de Alunos - registo e consulta.


- **Anselmo Ngola:** Tive como responsabilidade neste módulo a implementação do registo e consulta de alunos. Para tal, uma vez que não era do meu domínio, busquei conhecimentos sobre armazenamento de dados em ficheiros. Desenvolvi o módulo de registo de alunos, implementando funcionalidades como numero de identificação, nome completo, curso, turma e ano letivo e, por fim, o módulo de consulta de alunos - fornecendo as informações pessoais de cada aluno registado na plataforma

- **Daniel Filipe:** Planejei a expansão do product backlog com novas issues além das relacionadas com o MVP

- **Jurelmo Botelho:**  Em espera

- **Keny Marques:** Aguardando a review do módulo que fiz.

---

### Dia 4 — 28 de Dezembro de 2026 (Semana simulada 4)

**Objectivo do dia:** Fechar a Sprint e Fazer Review das Issues. 

- **Anselmo Ngola:** Aguardei a review do módulo que desenvolvi e, em função das criticas observadas, fiz os ajustes necessários.

- **Daniel Filipe:** Adicionei novas issues ao product backlog

- **Jurelmo Botelho:** Baixei as actualizações das duas novas branches criadas, testei o código em cada uma das branches, abri um Pull Request para análise das diferenças - após a análise fiz um merge das duas branches (com os novos trabalhos) com a develop (nossa branch principal antes da main). Comentei nas issues e dei sugestões de melhorias. Coloquei as issues como Done após verificar que funcionava bem localmente.

- **Keny Marques:** Actualizei a versão local do projecto através da branch develop, instalei e verifiquei as dependências e executei o backend e o frontend localmente. Realizei testes manuais para confirmar que a aplicação iniciava e funcionava correctamente.


**PRs abertos/revistos hoje:** https://github.com/users/Danfil25/projects/1/views/1?pane=issue&itemId=352542177&issue=Danfil25%7CCaderneta-Digital-JDKA%7C3; https://github.com/users/Danfil25/projects/1/views/1?pane=issue&itemId=352558014&issue=Danfil25%7CCaderneta-Digital-JDKA%7C4; https://github.com/users/Danfil25/projects/1/views/1?pane=issue&itemId=352558091&issue=Danfil25%7CCaderneta-Digital-JDKA%7C5
**Issues movidas no quadro:** #PB02 → Feito; #PB03 → Feito; PB04 → Feito;

---


## 5. Revisão da Sprint

**Data:** 28 de Dezembro de 2026

**Participantes:** 
- Anselmo Ngola
- Daniel Filipe
- Jurelmo Botelho
- Keny Marques

Tivemos uma reunião entre os elementos do Team para por meio de uma apresentação vermos o que foi feito desde o início até o final da Sprint-2. 

### O que foi demonstrado
1. Aplicação a executar localmente com a estrutura de gestão escolar criada;
2. Aplicação a executar localmente com a Gestão de ALunos funcionando

### Incremento entregue
- Issues concluídas: #PB02; #PB03; PB04;
---

## 6. Retrospectiva da Sprint

**Data:** 28 de Dezembro de 2026
**Formato:** Start / Stop / Continue

### O que correu bem (Continue)
- Reunião de Planejamento rápida e mais dinâmica - sabíamos exatamente o que queríamos fazer
- Dinamismo no uso do GitHub por parte de todos elementos - houve melhoria com relação a Sprint anterior.

### O que correu mal (Stop)
- Períodos longos sem trabalhar - por conta dos feriados e actividades familiares
- Alguns problemas por parte dos elementos do Team de rodarem os códigos dos outros

### O que melhorar na Sprint 2 (Start)
- Trabalhar todos os dias das Sprints.

---

## 7. Revisão de código realizada por cada membro

| Revisor | PR revisto | Autor do PR | Comentários / decisão | Data |
|---|---|---|---|---|
| Jurelmo Botelho | PR da Estrutura Escolar| Jurelmo Botelho | Funciona bem e tem o essencial - em análise se é preciso adicionar gestão de disciplinas e professores neste módulo | 28/12/2026|
| Jurelmo Botelho | PR da Gestão do ALuno | Jurelmo Botelho| O básico funciona muito bem, sugestão: adicionar a parte de registo de encarregados dos alunos | 28/12/2026 |

---

## 8. Medidas de fluxo do Kanban

| Medida | Valor | Como foi calculado |
|---|---|---|
| **WIP** | 3 | issues no estado "In progress" num mesmo dia |
| **Throughput** | 3 | número de issues concluídas durante a Sprint 2 |


### O que a equipa pretende melhorar na Sprint 3
1. Reduzir a Work Item Age máxima para 2 dias, revendo PRs no próprio dia.

---

## 9. Uso de Inteligência Artificial nesta Sprint

| Ferramenta | Finalidade | Aplicação no projecto | Forma de utilização | Verificação/validação |
|---|---|---|---|---|
| ChatGPT | Apoio técnico ao desenvolvimento e resolução de problemas. | Desenvolvimento do módulo de gestão da estrutura escolar. | Utilizado para obter explicações, sugestões de código, apoio na implementação de funcionalidades de registo, consulta e edição de turnos, cursos, classes e turmas, bem como orientação na resolução de problemas com Git, Vue.js e Node.js. | As sugestões foram analisadas e aplicadas manualmente. O funcionamento foi verificado através da execução local do backend e frontend e da realização de testes manuais. |


