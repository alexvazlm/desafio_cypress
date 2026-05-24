import { Given, Given as And, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { createUser } from "../../../support/utils/fakerData";
import userServices from "../../../services/userServices";
import productPage from "../../../pages/productPage";
import homePage from "../../../pages/homePage";
import cartPage from "../../../pages/cartPage";


let globalUser
let randomQuantity

Given('que acesso o sistema', () => {
    globalUser = createUser()

    // Gera uma quantidade aleatória entre 1 e 5
    randomQuantity = Math.floor(Math.random() * 5) + 1

    userServices.createUser(globalUser).then((response) => {
        expect(response.status).to.eq(200)
        cy.visit('/')
    })
})

When('busco o produto Men Tshirt', () => {
    homePage.navigateToProducts()

    // Insere Men Tshirt na barra de pesquisas
    productPage.searchProduct('Men Tshirt')
    productPage.viewProductDetails()

    // Insere uma quantidade aleatória para a quantidade de roupas
    cy.get('input#quantity').clear().type(String(randomQuantity))
})

And('adiciono o produto ao carrinho', () => {
    productPage.addToCart()
    productPage.verifySuccessModal()
    productPage.viewCart()
})

Then('devo validar o nome e o valor do produto no carrinho', () => {
    cartPage.verifyProductName('Men Tshirt')
    cartPage.verifyProductPrice('Rs. 400')
})

And('se a quantidade reflete o valor total', () => {
    cartPage.verifyProductQuantity(randomQuantity)
    cartPage.verifyTotalPriceCalculation()
})