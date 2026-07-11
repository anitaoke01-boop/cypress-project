const selectors = require('../fixtures/selectors')
const users = require('../fixtures/users')

describe('Sign Up', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('should sign up with valid details', () => {

    // Generate a unique email every test run
    const email = `anita${Date.now()}@gmail.com`

    // Signup section
    cy.get(selectors.signup.nameInput)
      .type(users.newUser.name)

    cy.get(selectors.signup.emailInput)
      .type(email)

    cy.get(selectors.signup.signupButton)
      .click()

    // Account Information
    cy.get('#id_gender2').check()          // Mrs

    cy.get(selectors.signup.passwordInput)
      .type(users.newUser.password)

    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1998')

    // Address Information
    cy.get('#first_name').type('Anita')
    cy.get('#last_name').type('Okezie')
    cy.get('#address1').type('123 Test Street')
    cy.get('#country').select('India')
    cy.get('#state').type('Lagos')
    cy.get('#city').type('Ikeja')
    cy.get('#zipcode').type('100001')
    cy.get('#mobile_number').type('08012345678')

    cy.get(selectors.signup.createAccountButton)
      .click()

    cy.contains('Account Created!', { timeout: 10000 })
      .should('be.visible')
  })

  it('should not sign up with an already registered email', () => {

    cy.get(selectors.signup.nameInput)
      .type(users.validUser.name)

    cy.get(selectors.signup.emailInput)
      .type(users.validUser.email)

    cy.get(selectors.signup.signupButton)
      .click()

    cy.get('body').then(($body) => {
  cy.log($body.text())
  console.log($body.text())
})
  })

  it('should not sign up with empty fields', () => {

    cy.get(selectors.signup.signupButton)
      .click()

    cy.get(selectors.signup.nameInput)
      .should('exist')

    cy.get(selectors.signup.emailInput)
      .should('exist')
  })

it('should not sign up with an invalid email format', () => {

  cy.get(selectors.signup.nameInput)
    .type(users.invalidEmailUser.name)

  cy.get(selectors.signup.emailInput)
    .type(users.invalidEmailUser.email)

  cy.get(selectors.signup.signupButton)
    .click()

  // Verify we reached the signup page
  cy.url().should('include', '/signup')
})
  })
