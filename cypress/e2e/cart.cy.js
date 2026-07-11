const selectors = require('../fixtures/selectors')
const users = require('../fixtures/users')

describe('Cart', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('should navigate to the cart page', () => {
    cy.get(selectors.cart.cartLink).first().click()
    cy.url().should('include', '/view_cart')
  })

  it('should display an empty cart when no items are added', () => {
    cy.get(selectors.cart.cartLink).first().click()
    cy.get('body').should('contain', 'Cart is empty')
  })

  it('should add a single product to the cart', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.contains('Blue Top').should('be.visible')
  })

  it('should add multiple products to the cart', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('Continue Shopping').click()

    cy.get('a[data-product-id="2"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.contains('Blue Top').should('be.visible')
  })

  it('should display the correct product name in the cart', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.contains('Blue Top').should('be.visible')
  })

  it('should display the correct product price in the cart', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.contains('Rs. 500').should('be.visible')
  })

  it('should display the correct quantity of the product', () => {
    cy.visit('/products')

    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.get('#quantity')
      .clear()
      .type('2')

    cy.contains('Add to cart').click()

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.get(selectors.cart.quantity)
      .should('contain', '2')
  })

  it('should remove a product from the cart', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.get(selectors.cart.deleteItem)
      .first()
      .click()

    cy.get('#empty_cart').should('be.be.visible')
  })

  it('should update the cart after removing a product', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.get(selectors.cart.deleteItem)
      .first()
      .click()

    cy.get('#empty_cart').should('be.visible')
  })

  it('should prompt the user to register or login before checkout', () => {
    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()

    cy.get(selectors.cart.proceedToCheckout)
      .click()

    cy.contains('Register / Login')
      .should('be.visible')
  })

  it('should proceed to checkout when logged in', () => {

    cy.visit('/login')

    cy.get(selectors.login.emailInput)
      .type(users.validUser.email)

    cy.get(selectors.login.passwordInput)
      .type(users.validUser.password)

    cy.get(selectors.login.loginButton)
      .click()

    cy.visit('/products')

    cy.get('a[data-product-id="1"]')
      .first()
      .click({ force: true })

    cy.get('#cartModal').should('be.visible')

    cy.contains('View Cart').click()


  })

})