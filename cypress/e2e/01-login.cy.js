/// <reference types="cypress" />

describe('CT-001 a CT-004 — Login', () => {

  it('CT-001 — Login com credenciais válidas redireciona para a página de produtos', () => {
    cy.visit('/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory')
    cy.get('.inventory_list').should('be.visible')
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    cy.url().should('eq', Cypress.config('baseUrl') + '/')
  })

  it('CT-002 — Usuário bloqueado exibe mensagem de erro específica', () => {
    cy.visit('/')
    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out')
  })

  it('CT-003 — Login com campos vazios exibe validação de campo obrigatório', () => {
    cy.visit('/')
    cy.get('[data-test="login-button"]').should('be.visible').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username is required')
  })

  it('CT-004 — Login com senha incorreta exibe mensagem de erro e mantém usuário na tela de login', () => {
    cy.visit('/')
    cy.get('[data-test="username"]').should('be.visible').type('standard_user')
    cy.get('[data-test="password"]').type('senha_errada')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match')
    cy.url().should('include', 'saucedemo.com')
  })

})