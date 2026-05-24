import { fakerPT_BR as faker } from '@faker-js/faker';

export function createUser() {

    const randomGender  = faker.helpers.arrayElement(['male', 'female']);
    const personalTitle = randomGender === 'male' ? 'Mr' : 'Mrs';
    const birthDate = faker.date.birthdate({ min: 18, max: 65, mode: 'age' });
    const validCountries = ['India', 'United States', 'Canada', 'Australia', 'Israel', 'New Zealand', 'Singapore'];


    return {
        name: faker.person.fullName({ sex: randomGender }),
        email: faker.internet.email(),
        password: Cypress.env("password"),
        title: personalTitle,
        birth_date: String(birthDate.getDate()).padStart(2, '0'),
        birth_month: String(birthDate.getMonth() + 1).padStart(2, '0'),
        birth_year: String(birthDate.getFullYear()),
        firstname: faker.person.firstName(randomGender),
        lastname: faker.person.lastName(randomGender),
        company: faker.company.name(),
        address1: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        country: validCountries[Math.floor(Math.random() * validCountries.length)],
        zipcode: faker.location.zipCode(),
        state:  faker.location.state(),
        city:  faker.location.city(),
        mobile_number: faker.phone.number()
    }
}