const PRODUCTS_MENU = 'a[href="/products"]'
const CART_MENU = 'a[href="/view_cart"]'
const AUTH_MENU = 'a[href="/login"]'

class HomePage {

    // Direciona para a página de Produtos
    navigateToProducts() {
        cy.get(PRODUCTS_MENU).click()
    }

    // Direciona para a página do Carrinho
    navigateToCart() {
        cy.get(CART_MENU).click()
    }

    // Direciona para a página de Autenticação
    navigateToAuth() {
        cy.get(AUTH_MENU).click()
    }

}

export default new HomePage()
