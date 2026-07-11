const selectors = {
  signup: {
    nameInput: 'input[data-qa="signup-name"]',
    emailInput: 'input[data-qa="signup-email"]',
    signupButton: 'button[data-qa="signup-button"]',
    passwordInput: 'input[data-qa="password"]',
    createAccountButton: 'button[data-qa="create-account"]',
    accountCreatedMessage: 'b'
  },

  login: {
    emailInput: 'input[data-qa="login-email"]',
    passwordInput: 'input[data-qa="login-password"]',
    loginButton: 'button[data-qa="login-button"]',
    errorMessage: 'p',
    loggedInAs: 'a:contains("Logged in as")'
  },

  product: {
  searchInput: '#search_product',
  searchButton: '#submit_search',
  productList: '.features_items .product-image-wrapper',
  viewProduct: 'a[href*="/product_details/"]',
  productName: '.product-information h2',
  addToCart: 'a.add-to-cart'
  },

  cart: {
    cartLink: 'a[href="/view_cart"]',
    cartItems: 'tr.cart_item',
    cartPrice: '.cart_price',
    quantity: '.cart_quantity',
    deleteItem: '.cart_quantity_delete',
    proceedToCheckout: '.check_out'
  }
}

module.exports = selectors