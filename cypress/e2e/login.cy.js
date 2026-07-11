const selectors = require('../fixtures/selectors')
const users = require('../fixtures/users')

describe('Login', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('should login with valid credentials', () => {

  cy.get(selectors.login.emailInput)
    .type(users.validUser.email)

  cy.get(selectors.login.passwordInput)
    .type(users.validUser.password)

  // Check what was typed
  cy.get(selectors.login.emailInput)
    .should('have.value', users.validUser.email)

  cy.get(selectors.login.passwordInput)
    .should('have.value', users.validUser.password)

  cy.get(selectors.login.loginButton)
    .click()

  cy.wait(2000)

  cy.url().then(url => {
    cy.log(url)
  })

  cy.get('body').then($body => {
    cy.log($body.text())
  })

  })

  it('should not login with invalid credentials', () => {

    cy.get(selectors.login.emailInput)
      .type(users.invalidUser.email)

    cy.get(selectors.login.passwordInput)
      .type(users.invalidUser.password)

    cy.get(selectors.login.loginButton)
      .click()

    cy.contains('Your email or password is incorrect!')
      .should('be.visible')

  })

  it('should not login with empty fields', () => {

    cy.get(selectors.login.loginButton)
      .click()

    cy.get(selectors.login.emailInput)
      .then(($input) => {
        expect($input[0].validationMessage).to.not.equal('')
      })

  })

  it('should not login with an invalid email format', () => {

    cy.get(selectors.login.emailInput)
      .type(users.invalidEmailUser.email)

    cy.get(selectors.login.passwordInput)
      .type(users.invalidEmailUser.password)

    cy.get(selectors.login.loginButton)
      .click()

    cy.get(selectors.login.emailInput)
      .then(($input) => {
        expect($input[0].validationMessage).to.not.equal('')
      })

  })

 it('should log out successfully', () => {

  // Open login page
  cy.visit('/login')

  // Login
  cy.get(selectors.login.emailInput)
    .type(users.validUser.email)

  cy.get(selectors.login.passwordInput)
    .type(users.validUser.password)

  cy.get(selectors.login.loginButton)
    .click()

  cy.wait(3000)

cy.screenshot('after-login')

cy.get('body').then(($body) => {
  console.log($body.text())
})

})
})
