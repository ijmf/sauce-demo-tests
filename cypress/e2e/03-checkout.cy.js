/// <reference types="cypress" />

describe('CT-008 a CT-010 — Checkout', () => {

  beforeEach(() => {
    cy.loginAsStandardUser()
    cy.addProductToCart('Sauce Labs Backpack')
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()
  })

  it('CT-008 — Checkout sem preencher campos exibe erro de campo obrigatório', () => {
    cy.get('[data-test="continue"]').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'First Name is required')
  })

  it('CT-009 — Finalizar compra com dados válidos exibe mensagem de sucesso', () => {
    cy.get('[data-test="firstName"]').type('Ivan')
    cy.get('[data-test="lastName"]').type('Ferreira')
    cy.get('[data-test="postalCode"]').type('72900-000')
    cy.get('[data-test="continue"]').click()

    cy.url().should('include', '/checkout-step-two')
    cy.get('[data-test="finish"]').click()

    cy.url().should('include', '/checkout-complete')
    cy.get('.complete-header').should('contain', 'Thank you for your order!')
  })

  it('CT-010 — Tela de resumo exibe itens, subtotal, taxa e total corretamente', () => {
    cy.get('[data-test="firstName"]').type('Ivan')
    cy.get('[data-test="lastName"]').type('Ferreira')
    cy.get('[data-test="postalCode"]').type('72900-000')
    cy.get('[data-test="continue"]').click()

    cy.url().should('include', '/checkout-step-two')

    cy.get('.cart_item').should('have.length.greaterThan', 0)
    cy.get('.inventory_item_name').should('contain', 'Sauce Labs Backpack')

    cy.get('.summary_subtotal_label').should('be.visible').and('contain', 'Item total')
    cy.get('.summary_tax_label').should('be.visible').and('contain', 'Tax')
    cy.get('.summary_total_label').should('be.visible').and('contain', 'Total')

    cy.get('.summary_subtotal_label').invoke('text').then((subtotalText) => {
      cy.get('.summary_tax_label').invoke('text').then((taxText) => {
        cy.get('.summary_total_label').invoke('text').then((totalText) => {
          const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''))
          const tax = parseFloat(taxText.replace(/[^0-9.]/g, ''))
          const total = parseFloat(totalText.replace(/[^0-9.]/g, ''))
          expect(total).to.be.closeTo(subtotal + tax, 0.01)
        })
      })
    })
  })

})