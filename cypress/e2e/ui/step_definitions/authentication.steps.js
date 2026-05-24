import { Given, Given as And, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { createUser } from "../../../support/utils/fakerData";
import userServices from "../../../services/userServices";
import homePage from "../../../pages/homePage";
import authPage from "../../../pages/authPage";


let globalUser;

// Cadastro via UI
Given( 'que acesso o site Automation Exercise', () => {
    cy.visit('/')
})

And('clico em Signup e Login', () => {
    homePage.navigateToAuth()
})

When('inicio um novo cadastro', () => {
    globalUser = createUser()
    authPage.signup(globalUser.name, globalUser.email)
    authPage.fillSignupForm(globalUser)
})

Then('devo visualizar a mensagem de conta criada com sucesso', () => {
    authPage.verifyAccountCreation()
})



// Login via API
Given('que possuo usuário válido criado via API', () => {
    globalUser = createUser()

    userServices.createUser(globalUser).then((response) => {
        expect(response.status).to.eq(200)

        cy.visit('/')
    })
})

When('realizo login', () => {
    homePage.navigateToAuth()
    authPage.login(globalUser.email, globalUser.password)
})

Then('devo visualizar a mensagem de login realizado com sucesso', () => {
    authPage.verifyLoginSuccess()
})