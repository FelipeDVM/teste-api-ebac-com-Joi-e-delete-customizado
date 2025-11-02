// ===============================
// Gera token de login
// ===============================
Cypress.Commands.add('token', (email, senha) => {
  return cy.request({
    method: 'POST',
    url: 'login',
    body: {
      email: email,
      password: senha
    }
  }).then((response) => {
    expect(response.status).to.equal(200)
    return response.body.authorization
  })
})

// ===============================
// Cadastra produto
// ===============================
Cypress.Commands.add('cadastrarProduto', (token, produto, preco, descricao, quantidade) => {
  return cy.request({
    method: 'POST',
    url: 'produtos',
    headers: { authorization: token },
    body: {
      nome: produto,
      preco: preco,
      descricao: descricao,
      quantidade: quantidade
    },
    failOnStatusCode: false
  })
})

// ===============================
// Cadastra usuário
// ===============================
Cypress.Commands.add('cadastrarUsuario', (token, nome, email, password, administrador) => {
  return cy.request({
    method: 'POST',
    url: 'usuarios',
    headers: { Authorization: token },
    body: {
      nome,
      email,
      password,
      administrador
    }
  })
})
 
// ===============================
// Cria produto
// ===============================

Cypress.Commands.add('criarProduto', (token) => {
  const produto = `Produto EBAC ${Math.floor(Math.random() * 100000)}`
  return cy.request({
    method: 'POST',
    url: 'produtos',
    headers: { authorization: token },
    body: {
      nome: produto,
      preco: 150,
      descricao: 'Produto criado para testes',
      quantidade: 10
    }
  })
})
