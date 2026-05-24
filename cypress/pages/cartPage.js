const CART_DESCRIPTION = '.cart_description'
const CART_PRICE = '.cart_price'
const CART_QUANTITY = '.cart_quantity'
const CART_TOTAL = '.cart_total'

class CartPage {

    // Verifica o nome do produto e valida se apresenta o valor correto
    verifyProductName(productName) {
        cy.get(CART_DESCRIPTION).should('contain', productName)
    }

    // Verifica o preço do produto e valida se apresenta o valor correto
    verifyProductPrice(productPrice) {
        cy.get(CART_PRICE).should('contain', productPrice)
    }

    // Valida a quantidade de produtos presente em tela
    verifyProductQuantity(expectedQuantity) {
        cy.get(CART_QUANTITY)
            .find('button')
            .should('have.text', String(expectedQuantity))
    }

    // Armazena a quantidade/preço e valida o preço total
    verifyTotalPriceCalculation() {
        cy.get(CART_PRICE).invoke('text').then((priceText) => {
            const price = parseFloat(priceText.replace('Rs.', '').trim())

            cy.get(CART_QUANTITY).find('button').invoke('text').then((quantityText) => {
                const quantity = parseInt(quantityText.trim(), 10)
                const expectedTotal = price * quantity

                cy.get(CART_TOTAL).invoke('text').then((totalText) => {
                    const actualTotal = parseFloat(totalText.replace('Rs.', '').trim())

                    expect(actualTotal).to.eq(expectedTotal)
                })
            })
        })
    }
}

export default new CartPage()