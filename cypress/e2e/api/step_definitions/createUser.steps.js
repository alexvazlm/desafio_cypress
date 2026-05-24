import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import {createUser} from "../../../support/utils/fakerData";
import userServices from "../../../services/userServices";

let user;      // Armazenará os dados do usuário que serão gerados
let response;  // Armazenará a resposta que o servidor enviar de volta

Given('que possuo dados válidos de usuário', () => {
    // Cria os dados aleatórios do usuário utilizando do faker e guarda na variável 'user'
    user = createUser()
})

When('inicio um novo cadastro pela API', () => {
    // Envia os dados do usuário para o servidor e aguarda (.then) o retorno
    userServices.createUser(user).then((res) => {
        // Guarda a resposta do servidor na variável 'response'
        response = res;
    })
})

Then('o novo usuário deve ser criado com sucesso', () => {
    // Verifica se o servidor respondeu com o código de sucesso (200)
    expect(response.status).to.eq(200)
    // Verifica se o texto enviado pelo servidor possui a mensagem "User created!"
    expect(response.body).to.contain('User created!')
})