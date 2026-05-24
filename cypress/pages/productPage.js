const INPUT_SEARCH = '#search_product'
const BTN_SEARCH = '#submit_search'
const BTN_VIEW_PRODUCT = 'a[href="/product_details/2"]'
const TXT_PRODUCT_NAME  = '.product-information > h2'
const TXT_PRODUCT_PRICE  = '.product-information span > span'
const BTN_ADD_TO_CART = 'button.cart'
const MODAL_SUCCESS = '.modal-content'
const BTN_VIEW_CART = '#cartModal a[href="/view_cart"]'
const BTN_CONT_SHOPPING = 'button.close-modal'

class ProductPage {

    // Recebe um termo específico, o digita na barra de pesquisa e busca o produto
    searchProduct(product) {
        cy.get(INPUT_SEARCH).type(product)
        cy.get(BTN_SEARCH).click()
    }

    // Seleciona o primeiro resultado encontrado com "Ver Produto"
    viewProductDetails() {
        cy.get(BTN_VIEW_PRODUCT).first().click()
    }

    // Armazena o nome do produto para validação futura
    getProductName() {
        cy.get(TXT_PRODUCT_NAME).invoke('text')
    }

    // Armazena o preço do produto para validação futura
    getProductPrice() {
        cy.get(TXT_PRODUCT_PRICE).invoke('text')
    }

    // Clica em colocar o item selecionado dentro do carrinho
    addToCart() {
        cy.get(BTN_ADD_TO_CART).click()
    }

    // Verifica se o modal é apresentado corretamente
    verifySuccessModal() {
        cy.get(MODAL_SUCCESS).should('be.visible')
    }

    // Clica no botão que direciona ao carrinho
    viewCart() {
        cy.get(BTN_VIEW_CART).click()
    }

    // Clica no botão para fechar o modal e continuar suas compras
    continueShopping() {
        cy.get(BTN_CONT_SHOPPING).click()
    }

}

export default new ProductPage()