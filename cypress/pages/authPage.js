const INPUT_LOGIN_EMAIL = 'input[data-qa="login-email"]'
const INPUT_LOGIN_PASSWORD = 'input[data-qa="login-password"]'
const BTN_LOGIN = 'button[data-qa="login-button"]'
const TXT_LOGGED = 'Logged in as'
const INPUT_SIGNUP_NAME = 'input[data-qa="signup-name"]'
const INPUT_SIGNUP_EMAIL = 'input[data-qa="signup-email"]'
const BTN_SIGNUP = 'button[data-qa="signup-button"]'
const INPUT_SIGNUP_PASSWORD = '[data-qa="password"]'
const INPUT_FIRSTNAME = '[data-qa="first_name"]'
const INPUT_LASTNAME = '[data-qa="last_name"]'
const INPUT_COMPANY = '[data-qa="company"]'
const INPUT_ADDRESS = '[data-qa="address"]'
const INPUT_ADDRESS2 = '[data-qa="address2"]'
const SELECT_COUNTRY = '[data-qa="country"]'
const INPUT_STATE = '[data-qa="state"]'
const INPUT_CITY = '[data-qa="city"]'
const INPUT_ZIPCODE = '[data-qa="zipcode"]'
const INPUT_MOBILE = '[data-qa="mobile_number"]'
const SELECT_DAY = '[data-qa="days"]'
const SELECT_MONTH = '[data-qa="months"]'
const SELECT_YEAR = '[data-qa="years"]'
const BTN_CREATE_ACCOUNT = '[data-qa="create-account"]'
const TXT_ACCOUNT_CREATED = 'Account Created!'

class AuthPage {

    // Executa o fluxo completo de login
    login(email, password) {
        cy.get(INPUT_LOGIN_EMAIL).type(email)
        cy.get(INPUT_LOGIN_PASSWORD).type(password)
        cy.get(BTN_LOGIN).click()
    }

    // Valida se o login foi bem-sucedido
    verifyLoginSuccess() {
        cy.contains(TXT_LOGGED).should('be.visible')
    }

    // Inicia a primeira etapa do cadastro preenchendo o nome e e-mail
    signup(name, email) {
        cy.get(INPUT_SIGNUP_NAME).type(name)
        cy.get(INPUT_SIGNUP_EMAIL).type(email)
        cy.get(BTN_SIGNUP).click()
    }

    // Preenche o formulário completo com todas informações necessárias, utilizando dados dinâmicos do Faker
    fillSignupForm(user) {

        // Seleciona o gênero de acordo com o título 'Mr' ou 'Mrs' vindo do Faker
        const genderId = user.title === 'Mr' ? '#id_gender1' : '#id_gender2';
        cy.get(genderId).click();

        // Insere a senha
        cy.get(INPUT_SIGNUP_PASSWORD).type(user.password)

        // Seleciona as opções de data de nascimento do usuário
        cy.get(SELECT_DAY).select(String(Number(user.birth_date)))
        cy.get(SELECT_MONTH).select(String(Number(user.birth_month)))
        cy.get(SELECT_YEAR).select(String(Number(user.birth_year)))

        // Preenche as informações pessoais e de localização do usuário
        cy.get(INPUT_FIRSTNAME).type(user.firstname)
        cy.get(INPUT_LASTNAME).type(user.lastname)
        cy.get(INPUT_COMPANY).type(user.company)
        cy.get(INPUT_ADDRESS).type(user.address1)
        cy.get(INPUT_ADDRESS2).type(user.address2)
        cy.get(SELECT_COUNTRY).select(user.country)
        cy.get(INPUT_STATE).type(user.state)
        cy.get(INPUT_CITY).type(user.city)
        cy.get(INPUT_ZIPCODE).type(user.zipcode)
        cy.get(INPUT_MOBILE).type(user.mobile_number)
        cy.get(BTN_CREATE_ACCOUNT).click()
    }

    // Valida se a criação de usuário foi bem-sucedida
    verifyAccountCreation() {
        cy.contains(TXT_ACCOUNT_CREATED).should('be.visible')
    }
}

export default new AuthPage()