# Caderneta Digital do Coordenador de Turno

Aplicação web desenvolvida para apoiar o **Coordenador de Turno** no acompanhamento diário da escola, permitindo gerir turmas, alunos, registar ocorrências disciplinares/pedagógicas e controlar o acesso de utilizadores por perfil.

---

## Funcionalidades Principais (Sprint 1)

* **Autenticação segura:** Login com palavra-passe encriptada (`bcryptjs`) e geração de tokens JWT (`jsonwebtoken`).
* **Controlo de acesso por perfil:** Redireccionamento e permissões diferenciadas para perfis de **Coordenador de Turno** e **Administrador/Direcção**.
* **Interface responsiva:** Ecrãs iniciais de login, listagem de turmas e registo de ocorrências.


## Funcionalidades Principais (Sprint 2)

* **Base da Estrutura Escolar:** registo de turmas, alunos, cursos, salas e turnos.
* **Gestão Escolar:** registo e consulta de alunos.

---

## Tecnologias Utilizadas

### Frontend
* Vue.js 3 (Composition API)
* Vue Router 4
* Vite 6

### Backend
* Node.js (ES Modules)
* Express 5
* JWT (`jsonwebtoken`) & `bcryptjs`
* CORS

---

## Estrutura do Projecto

```text
caderneta-digital/
├── docs/               # Documentação de requisitos e diagramas de casos de uso
├── sprints/            # Registos e planeamento das Sprints (Scrum / Kanban)
├── projecto/           # Projecto Web
│   ├── server/         # API backend
│   ├──src/             # Ponto de entrada dos files do proejcto frontend
│   ├── index.html      # init page
│   ├── .env            # Variáveis de ambiente (não versionado)
│   ├── package.json    # Dependências e scripts do projecto
└── README.md           # Documentação técnica
```

---

## Pré-requisitos

Antes de começar, certifique-se de que tem instalado na sua máquina:

* **Node.js** (versão 20.6 ou superior, necessária para suporte nativo à flag `--env-file`)
* **npm** (instalado automaticamente com o Node.js)
* **Git**

---

## Instalação e Configuração

### 1. Clonar o repositório
```bash
git clone <URL_DO_REPOSITORIO>
cd caderneta-digital
```

### 2. Instalar as dependências
Na pasta raiz do projecto, execute:
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Crie um ficheiro `.env` na **raiz do projecto** e defina a chave secreta para assinatura dos tokens JWT (e a URL da API, caso aplicável):
```env
JWT_SECRET=sua_chave_secreta_segura_aqui
VITE_API_URL=http://localhost:3000
```
> **Nota:** O servidor backend não arranca se a variável `JWT_SECRET` não estiver definida no ficheiro `.env`.

---

## Como Executar Localmente

Para o sistema funcionar correctamente, é necessário executar o **backend** e o **frontend** em **dois terminais separados**, ambos posicionados na **pasta raiz** do projecto.

### Terminal 1 — Iniciar o Servidor (Backend)
```bash
npm run server
```
O servidor API ficará activo em: `http://localhost:3000`

### Terminal 2 — Iniciar a Interface (Frontend)
```bash
npm run dev
```
A aplicação ficará acessível no navegador através do endereço apresentado no terminal (por defeito: `http://localhost:5173`).

---

## Credenciais de Teste


| Perfil | Email / Utilizador | Palavra-passe |
|---|---|---|
| Coordenador de Turno | `Senha123!` | `teste01` |
| Administrador | `Senha123!` | `admin01` |
| Director | `Senha123!` | `director01` |

---

## Equipa de Desenvolvimento

* **Daniel Filipe**
* **Keny Marques**
* **Jurelmo Botelho**
* **Anselmo Ngola**

---

## Licença

Projecto desenvolvido para fins académicos.
