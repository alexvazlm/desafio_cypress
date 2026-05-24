
class userServices {

    createUser(body) {
        return cy.request({
            method: 'POST',
            url: '/api/createAccount',
            form: true,
            body
        })
    }
}

export default new userServices()