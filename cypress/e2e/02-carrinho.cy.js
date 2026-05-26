/// <reference types="cypress" />

describe('CT-005 a CT-007 — Carrinho', () => {

  it('CT-005 — Adicionar produto ao carrinho atualiza o badge do ícone', () => {
    cy.loginAsStandardUser()
    cy.addProductToCart('Sauce Labs Backpack')

    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('have.text', '1')
  })

  it('CT-006 — Remover produto do carrinho volta o badge para zero', () => {
    cy.loginAsStandardUser()
    cy.addProductToCart('Sauce Labs Backpack')
    cy.get('.shopping_cart_badge').should('have.text', '1')

    cy.contains('.inventory_item', 'Sauce Labs Backpack')
      .find('button')
      .click()

    cy.get('.shopping_cart_badge').should('not.exist')
  })

  it('CT-007 — Produto adicionado aparece no carrinho com nome e preço corretos', () => {
    cy.loginAsStandardUser()
    cy.addProductToCart('Sauce Labs Bike Light')

    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart')

    cy.get('.cart_item').should('have.length', 1)
    cy.get('.inventory_item_name').should('contain', 'Sauce Labs Bike Light')
    cy.get('.inventory_item_price').should('contain', '$9.99')
  })

})