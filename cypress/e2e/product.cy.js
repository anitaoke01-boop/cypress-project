const selectors = require('../fixtures/selectors')

describe('Test', () => {
  it('works', () => {
    expect(true).to.equal(true)
  })
})

  beforeEach(() => {
    cy.visit('/products')
  })

  // Product Listing

  it('should display the products page', () => {
    cy.url().should('include', '/products')
    cy.get(selectors.product.productList).should('be.visible')
  })

  it('should display at least one product', () => {
    cy.get(selectors.product.productList)
      .its('length')
      .should('be.greaterThan', 0)
  })

  // Search

  it('should search for a product and return results', () => {
    cy.get(selectors.product.searchInput).type('shirt')
    cy.get(selectors.product.searchButton).click()

    cy.contains('Searched Products').should('be.visible')

    cy.get(selectors.product.productList)
      .should('have.length.greaterThan', 0)
  })

  it('should display searched product name', () => {
    cy.get(selectors.product.searchInput).type('jeans')
    cy.get(selectors.product.searchButton).click()

    cy.contains('Searched Products').should('be.visible')

    cy.get(selectors.product.productList)
      .should('have.length.greaterThan', 0)
  })

  it('should remain on the products page when search is empty', () => {
    cy.get(selectors.product.searchButton).click()

    cy.url().should('include', '/products')
  })

  // Product Details

  it('should open the product detail page', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.url().should('include', '/product_details')
  })

  it('should display product name', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.get(selectors.product.productName)
      .should('be.visible')
  })

  it('should display product price', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.contains('Rs.').should('be.visible')
  })

  it('should display product category', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.contains('Category').should('be.visible')
  })

  it('should display product availability', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.contains('Availability').should('be.visible')
  })

  it('should display product brand', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.contains('Brand').should('be.visible')
  })

  // Add to Cart

  it('should add a product to the cart from the products page', () => {
    cy.get(selectors.product.addToCart)
      .first()
      .click({ force: true })

    cy.get('#cartModal')
      .should('be.visible')
  })

  it('should display View Cart after adding a product', () => {
    cy.get(selectors.product.addToCart)
      .first()
      .click({ force: true })

    cy.get('#cartModal')
      .should('be.visible')

    cy.contains('View Cart')
      .should('be.visible')
  })

  it('should add a product from the product detail page', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.contains('Add to cart')
      .click()

    cy.get('#cartModal')
      .should('be.visible')
  })

  it('should update quantity before adding to cart', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.get('#quantity')
      .clear()
      .type('3')

    cy.contains('Add to cart')
      .click()

    cy.get('#cartModal')
      .should('be.visible')

    cy.contains('View Cart')
      .click()

    cy.get('.cart_quantity')
      .should('contain', '3')
  })

  // Navigation

  it('should return to the products page', () => {
    cy.get(selectors.product.viewProduct)
      .first()
      .click()

    cy.go('back')

    cy.url().should('include', '/products')
  })

