// Pedidos ao servidor com o token da sessão
export async function pedir(caminho, opcoes = {}) {
  let resposta

  try {
    resposta = await fetch('http://localhost:3000/api' + caminho, {
      ...opcoes,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.getItem('token')}`
      }
    })
  } catch {
    throw new Error('Não foi possível contactar o servidor.')
  }

  const dados = await resposta.json().catch(() => ({}))

  if (!resposta.ok) {
    throw new Error(dados.mensagem || 'Ocorreu um erro no servidor.')
  }

  return dados
}
