/// <reference types="cypress" />
import contrato from '../contracts/usuarios.contract'

describe('Testes da Funcionalidade Usuários', () => {
    let token

    // Gera token antes de todos os testes
    before(() => {
        cy.token('fulano@qa.com', 'teste').then(tkn => { token = tkn })
    })

    //  Teste de contrato com Joi
    it('Deve validar contrato de usuários com Joi', () => {
        cy.request('usuarios').then(response => {
            const validacao = contrato.validate(response.body)
            expect(validacao.error).to.be.undefined
        })
    })

    // Listar usuários
    it('Deve listar usuários cadastrados', () => {
        cy.request({
            method: 'GET',
            url: 'usuarios'
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body).to.have.property('usuarios')
            expect(response.duration).to.be.lessThan(1000)
        })
    })

    // Cadastrar usuário com sucesso
    it('Deve cadastrar um usuário com sucesso', () => {
        let email = `usuario_${Math.floor(Math.random() * 100000)}@qa.com`
        cy.request({
            method: 'POST',
            url: 'usuarios',
            body: {
                "nome": "Usuário EBAC",
                "email": email,
                "password": "teste",
                "administrador": "true"
            }
        }).then(response => {
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal('Cadastro realizado com sucesso')
        })
    })

    // Cadastrar usuário com email inválido
    it('Deve validar um usuário com email inválido', () => {
        cy.request({
            method: 'POST',
            url: 'usuarios',
            failOnStatusCode: false,
            body: {
                "nome": "Usuário Inválido",
                "email": "emailinvalido",
                "password": "teste",
                "administrador": "false"
            }
        }).then(response => {
            expect(response.status).to.equal(400)
            expect(response.body.email).to.equal('email deve ser um email válido')
        })
    })

    // Editar usuário previamente cadastrado
    it('Deve editar um usuário previamente cadastrado', () => {
        let email = `usuario_edit_${Math.floor(Math.random() * 100000)}@qa.com`
        cy.request({
            method: 'POST',
            url: 'usuarios',
            body: {
                "nome": "Usuário Editável",
                "email": email,
                "password": "teste",
                "administrador": "true"
            }
        }).then(response => {
            const id = response.body._id
            cy.request({
                method: 'PUT',
                url: `usuarios/${id}`,
                body: {
                    "nome": "Usuário Editado",
                    "email": email,
                    "password": "novaSenha",
                    "administrador": "false"
                }
            }).then(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Registro alterado com sucesso')
            })
        })
    })

    // Deletar usuário previamente cadastrado usando comando customizado
    it('Deve deletar um usuário previamente cadastrado', () => {
        let email = `usuario_del_${Math.floor(Math.random() * 100000)}@qa.com`

        cy.cadastrarUsuario(token, "Usuário Deletável", email, "teste", "true")
            .then(response => {
                const id = response.body._id
                cy.request({
                    method: 'DELETE',
                    url: `usuarios/${id}`,
                    headers: { Authorization: token }
                }).then(response => {
                    expect(response.status).to.equal(200)
                    expect(response.body.message).to.equal('Registro excluído com sucesso')
                })
            })
    })
})