// ***********************************************
// Comandos customizados para os testes do Sauce Demo
// ***********************************************

/**
 * Realiza login no Sauce Demo
 * @param {string} username - Nome do usuário
 * @param {string} password - Senha
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/', { timeout: 120000, retryOnNetworkFailure: true })
  cy.get('[data-test="username"]', { timeout: 15000 }).should('be.visible')
  cy.get('[data-test="username"]').type(username)
  cy.get('[data-test="password"]').type(password)
  cy.get('[data-test="login-button"]').click()
})
/**
 * Realiza login com o usuário padrão válido
 */
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.login('standard_user', 'secret_sauce')
})
/**
 * Adiciona um produto ao carrinho pelo nome
 * @param {string} productName - Nome exato do produto
 */
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains('.inventory_item', productName)
    .find('button')
    .click()
})
