
<script setup>
import { ref, onMounted } from 'vue'

const mensagem = ref('')
const erro = ref('')
const carregando = ref(false)

const separadorActivo = ref('turmas')

const tipo = ref('')
const designacao = ref('')
const cursoId = ref('')
const classeId = ref('')
const turnoId = ref('')

const registoEmEdicao = ref(null)

const estrutura = ref({
  turnos: [],
  cursos: [],
  classes: [],
  turmas: []
})

// Consultar toda a estrutura escolar
async function consultarEstrutura() {
  carregando.value = true
  erro.value = ''

  try {
    const token = sessionStorage.getItem('token')

    const resposta = await fetch(
      'http://localhost:3000/api/estrutura',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const dados = await resposta.json()

    if (!resposta.ok) {
      throw new Error(
        dados.mensagem || 'Erro ao consultar a estrutura.'
      )
    }

    estrutura.value = dados

  } catch (e) {
    erro.value = e.message || 'Não foi possível carregar os dados.'
  } finally {
    carregando.value = false
  }
}

// Guardar um novo registo ou alterações
async function guardarRegisto() {
  erro.value = ''
  mensagem.value = ''

  if (!tipo.value || !designacao.value.trim()) {
    erro.value = 'Preencha todos os campos obrigatórios.'
    return
  }

  if (
    tipo.value === 'turmas' &&
    (!cursoId.value || !classeId.value || !turnoId.value)
  ) {
    erro.value = 'Seleccione o curso, a classe e o turno da turma.'
    return
  }

  try {
    const token = sessionStorage.getItem('token')
    const registo = registoEmEdicao.value
    const categoria = tipo.value

    const url = registo
      ? `http://localhost:3000/api/estrutura/${categoria}/${registo.id}`
      : `http://localhost:3000/api/estrutura/${categoria}`

    const resposta = await fetch(url, {
      method: registo ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        designacao: designacao.value.trim(),
        cursoId: cursoId.value,
        classeId: classeId.value,
        turnoId: turnoId.value
      })
    })

    const dados = await resposta.json()

    if (!resposta.ok) {
      throw new Error(dados.mensagem || 'Erro ao guardar registo.')
    }

    mensagem.value = dados.mensagem

    limparFormulario()

    await consultarEstrutura()

  } catch (e) {
    erro.value = e.message || 'Não foi possível guardar o registo.'
  }
}

// Carregar dados no formulário para edição
function editarRegisto(tipoRegisto, registo) {
  registoEmEdicao.value = {
    ...registo,
    tipo: tipoRegisto
  }

  tipo.value = tipoRegisto
  designacao.value = registo.designacao

  cursoId.value = registo.cursoId || ''
  classeId.value = registo.classeId || ''
  turnoId.value = registo.turnoId || ''

  separadorActivo.value = tipoRegisto

  mensagem.value = 'A editar registo.'
  erro.value = ''

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Eliminar um registo
async function eliminarRegisto(tipoRegisto, registo) {
  const confirmar = window.confirm(
    `Tem a certeza de que pretende eliminar "${registo.designacao}"?`
  )

  if (!confirmar) return

  erro.value = ''
  mensagem.value = ''

  try {
    const token = sessionStorage.getItem('token')

    const resposta = await fetch(
      `http://localhost:3000/api/estrutura/${tipoRegisto}/${registo.id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const dados = await resposta.json()

    if (!resposta.ok) {
      throw new Error(dados.mensagem || 'Erro ao eliminar registo.')
    }

    mensagem.value = dados.mensagem

    if (
      registoEmEdicao.value &&
      registoEmEdicao.value.id === registo.id
    ) {
      limparFormulario()
    }

    await consultarEstrutura()

  } catch (e) {
    erro.value = e.message || 'Não foi possível eliminar o registo.'
  }
}

// Limpar formulário
function limparFormulario() {
  tipo.value = ''
  designacao.value = ''
  cursoId.value = ''
  classeId.value = ''
  turnoId.value = ''
  registoEmEdicao.value = null
}

// Cancelar edição
function cancelarEdicao() {
  limparFormulario()
  mensagem.value = 'Edição cancelada.'
  erro.value = ''
}

// Obter designação de curso, classe e turno de uma turma
function obterDesignacao(lista, id) {
  const elemento = lista.find(item => item.id === id)
  return elemento ? elemento.designacao : 'Não encontrado'
}

onMounted(consultarEstrutura)
</script>

<template>
  <div class="estrutura">

    <header class="cabecalho">
      <h1>Gestão da estrutura escolar</h1>
      <p>Gerir turnos, cursos, classes e turmas.</p>
    </header>

    <!-- Mensagens -->
    <p v-if="carregando" class="aviso">
      A carregar os dados...
    </p>

    <p v-if="mensagem" class="aviso sucesso" role="status">
      {{ mensagem }}
    </p>

    <p v-if="erro" class="aviso erro" role="alert">
      {{ erro }}
    </p>

    <!-- Formulário -->
    <section class="cartao">

      <h2>
        {{ registoEmEdicao ? 'Editar registo' : 'Novo registo' }}
      </h2>

      <form class="grelha" @submit.prevent="guardarRegisto">

        <div class="campo">
          <label for="tipo">Tipo *</label>

          <select
            id="tipo"
            v-model="tipo"
            :disabled="!!registoEmEdicao"
            required
          >
            <option value="">Seleccionar</option>
            <option value="turnos">Turno</option>
            <option value="cursos">Curso</option>
            <option value="classes">Classe</option>
            <option value="turmas">Turma</option>
          </select>
        </div>

        <div class="campo">
          <label for="designacao">Designação *</label>

          <input
            id="designacao"
            v-model="designacao"
            type="text"
            placeholder="Introduza a designação"
            required
          >
        </div>

        <!-- Campos adicionais para turmas -->
        <template v-if="tipo === 'turmas'">

          <div class="campo">
            <label for="curso">Curso *</label>

            <select id="curso" v-model="cursoId" required>
              <option value="">Seleccionar curso</option>

              <option
                v-for="curso in estrutura.cursos"
                :key="curso.id"
                :value="curso.id"
              >
                {{ curso.designacao }}
              </option>
            </select>
          </div>

          <div class="campo">
            <label for="classe">Classe *</label>

            <select id="classe" v-model="classeId" required>
              <option value="">Seleccionar classe</option>

              <option
                v-for="classe in estrutura.classes"
                :key="classe.id"
                :value="classe.id"
              >
                {{ classe.designacao }}
              </option>
            </select>
          </div>

          <div class="campo">
            <label for="turno">Turno *</label>

            <select id="turno" v-model="turnoId" required>
              <option value="">Seleccionar turno</option>

              <option
                v-for="turno in estrutura.turnos"
                :key="turno.id"
                :value="turno.id"
              >
                {{ turno.designacao }}
              </option>
            </select>
          </div>

        </template>

        <div class="largo botoes-formulario">

          <button type="submit">
            {{
              registoEmEdicao
                ? 'Guardar alterações'
                : 'Guardar registo'
            }}
          </button>

          <button
            v-if="registoEmEdicao"
            type="button"
            class="botao-cancelar"
            @click="cancelarEdicao"
          >
            Cancelar edição
          </button>

        </div>

      </form>
    </section>

    <!-- Separadores -->
    <section class="cartao">

      <h2>Elementos registados</h2>

      <div class="separadores">

        <button
          type="button"
          :class="{ activo: separadorActivo === 'turmas' }"
          @click="separadorActivo = 'turmas'"
        >
          Turmas
        </button>

        <button
          type="button"
          :class="{ activo: separadorActivo === 'turnos' }"
          @click="separadorActivo = 'turnos'"
        >
          Turnos
        </button>

        <button
          type="button"
          :class="{ activo: separadorActivo === 'cursos' }"
          @click="separadorActivo = 'cursos'"
        >
          Cursos
        </button>

        <button
          type="button"
          :class="{ activo: separadorActivo === 'classes' }"
          @click="separadorActivo = 'classes'"
        >
          Classes
        </button>

      </div>

      <!-- Tabela de turmas -->
      <div v-if="separadorActivo === 'turmas'" class="painel-sep rolar">

        <table>
          <thead>
            <tr>
              <th>Turma</th>
              <th>Curso</th>
              <th>Classe</th>
              <th>Turno</th>
              <th>Acções</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="turma in estrutura.turmas" :key="turma.id">

              <td>{{ turma.designacao }}</td>

              <td>
                {{ obterDesignacao(estrutura.cursos, turma.cursoId) }}
              </td>

              <td>
                {{ obterDesignacao(estrutura.classes, turma.classeId) }}
              </td>

              <td>
                {{ obterDesignacao(estrutura.turnos, turma.turnoId) }}
              </td>

              <td class="acoes">
                <button
                  type="button"
                  @click="editarRegisto('turmas', turma)"
                >
                  Editar
                </button>

                <button
                  type="button"
                  class="botao-eliminar"
                  @click="eliminarRegisto('turmas', turma)"
                >
                  Eliminar
                </button>
              </td>

            </tr>

            <tr v-if="estrutura.turmas.length === 0">
              <td colspan="5" class="texto">
                Nenhuma turma registada.
              </td>
            </tr>
          </tbody>
        </table>

      </div>

      <!-- Tabela de turnos -->
      <div v-if="separadorActivo === 'turnos'" class="painel-sep rolar">

        <table>
          <thead>
            <tr>
              <th>Turno</th>
              <th>Acções</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="turno in estrutura.turnos" :key="turno.id">

              <td>{{ turno.designacao }}</td>

              <td class="acoes">
                <button
                  type="button"
                  @click="editarRegisto('turnos', turno)"
                >
                  Editar
                </button>

                <button
                  type="button"
                  class="botao-eliminar"
                  @click="eliminarRegisto('turnos', turno)"
                >
                  Eliminar
                </button>
              </td>

            </tr>

            <tr v-if="estrutura.turnos.length === 0">
              <td colspan="2" class="texto">
                Nenhum turno registado.
              </td>
            </tr>
          </tbody>
        </table>

      </div>

      <!-- Tabela de cursos -->
      <div v-if="separadorActivo === 'cursos'" class="painel-sep rolar">

        <table>
          <thead>
            <tr>
              <th>Curso</th>
              <th>Acções</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="curso in estrutura.cursos" :key="curso.id">

              <td>{{ curso.designacao }}</td>

              <td class="acoes">
                <button
                  type="button"
                  @click="editarRegisto('cursos', curso)"
                >
                  Editar
                </button>

                <button
                  type="button"
                  class="botao-eliminar"
                  @click="eliminarRegisto('cursos', curso)"
                >
                  Eliminar
                </button>
              </td>

            </tr>

            <tr v-if="estrutura.cursos.length === 0">
              <td colspan="2" class="texto">
                Nenhum curso registado.
              </td>
            </tr>
          </tbody>
        </table>

      </div>

      <!-- Tabela de classes -->
      <div v-if="separadorActivo === 'classes'" class="painel-sep rolar">

        <table>
          <thead>
            <tr>
              <th>Classe</th>
              <th>Acções</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="classe in estrutura.classes" :key="classe.id">

              <td>{{ classe.designacao }}</td>

              <td class="acoes">
                <button
                  type="button"
                  @click="editarRegisto('classes', classe)"
                >
                  Editar
                </button>

                <button
                  type="button"
                  class="botao-eliminar"
                  @click="eliminarRegisto('classes', classe)"
                >
                  Eliminar
                </button>
              </td>

            </tr>

            <tr v-if="estrutura.classes.length === 0">
              <td colspan="2" class="texto">
                Nenhuma classe registada.
              </td>
            </tr>
          </tbody>
        </table>

      </div>

    </section>

  </div>
</template>

<style scoped>
.estrutura {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cabecalho h1 {
  margin-bottom: 6px;
}

.cabecalho p {
  color: #666;
}

.cartao {
  background: #fff;
  border-radius: 10px;
  padding: 22px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.cartao h2 {
  margin-top: 0;
  margin-bottom: 18px;
}

.grelha {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.campo label {
  font-weight: 600;
}

.campo input,
.campo select {
  width: 100%;
  box-sizing: border-box;
  padding: 11px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: #fff;
}

.campo input:focus,
.campo select:focus {
  outline: 2px solid #2563eb;
  border-color: #2563eb;
}

.campo select:disabled {
  background: #eee;
  cursor: not-allowed;
}

.largo {
  grid-column: 1 / -1;
}

.botoes-formulario {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

button {
  padding: 9px 14px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

button:hover {
  opacity: 0.88;
}

.botao-cancelar {
  background: #64748b;
}

.botao-eliminar {
  background: #dc2626;
}

.separadores {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.separadores button {
  background: #e5e7eb;
  color: #333;
}

.separadores button.activo {
  background: #2563eb;
  color: white;
}

.painel-sep {
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  width: 100%;
  min-height: 40px;
}

.rolar {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

th {
  background: #f3f4f6;
  font-weight: 600;
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.texto {
  text-align: center;
  color: #777;
}

.aviso {
  padding: 12px;
  border-radius: 6px;
  background: #e5e7eb;
}

.sucesso {
  background: #dcfce7;
  color: #166534;
}

.erro {
  background: #fee2e2;
  color: #991b1b;
}

@media (max-width: 650px) {
  .grelha {
    grid-template-columns: 1fr;
  }

  .cartao {
    padding: 15px;
  }

  th,
  td {
    padding: 9px;
  }
}
</style>
