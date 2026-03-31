import FormPage from '../pageObjects/formPage';

describe('Final Task', () => {

  it('Fill and submit form', () => {

    FormPage.visit();

    // BASIC INFO
    FormPage.firstName.type('Martin');
    FormPage.lastName.type('Onyeche');
    FormPage.email.type('martin@test.com');

    cy.get('label[for="gender-radio-1"]').click();
    FormPage.mobile.type('1234567890');

    // DATE (WIDGET - REQUIRED)
    FormPage.dateOfBirth.click();
    cy.get('.react-datepicker__year-select').select('1993');
    cy.get('.react-datepicker__month-select').select('February');
    cy.contains('.react-datepicker__day', '28').click();

    // SUBJECT
    FormPage.subjects.type('Economics{enter}');

    // HOBBY
    cy.get('label[for="hobbies-checkbox-3"]').click();

    // FILE UPLOAD
    FormPage.uploadPicture.selectFile('cypress/files/image.jpg');

    // ADDRESS
    FormPage.address.type('Test Address');

    // STATE
    cy.get('#state').click();
    cy.contains('NCR').click();

    // CITY
    cy.get('#city').click();
    cy.contains('Delhi').click();

    // SUBMIT (FIXED)
    FormPage.submitButton.scrollIntoView().click();

    // VALIDATION (FIXED)
    cy.contains('td', 'Student Name').siblings('td').should('have.text', 'Martin Onyeche');
    cy.contains('td', 'Student Email').siblings('td').should('have.text', 'martin@test.com');
    cy.contains('td', 'Gender').siblings('td').should('have.text', 'Male');
    cy.contains('td', 'Mobile').siblings('td').should('have.text', '1234567890');
    cy.contains('td', 'Date of Birth').siblings('td').should('have.text', '28 February,1993');
    cy.contains('td', 'Subjects').siblings('td').should('have.text', 'Economics');
    cy.contains('td', 'Hobbies').siblings('td').should('have.text', 'Music');
    cy.contains('td', 'Picture').siblings('td').should('contain', 'image.jpg');
    cy.contains('td', 'Address').siblings('td').should('have.text', 'Test Address');
    cy.contains('td', 'State and City').siblings('td').should('have.text', 'NCR Delhi');

  });

});