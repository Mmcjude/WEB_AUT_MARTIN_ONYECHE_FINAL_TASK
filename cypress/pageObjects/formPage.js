class FormPage {
  static visit() {
    cy.visit('https://demoqa.com/automation-practice-form');
  }

  static get firstName() {
    return cy.get('#firstName');
  }

  static get lastName() {
    return cy.get('#lastName');
  }

  static get email() {
    return cy.get('#userEmail');
  }

  static get mobile() {
    return cy.get('#userNumber');
  }

  static get dateOfBirth() {
    return cy.get('#dateOfBirthInput');
  }

  static get subjects() {
    return cy.get('#subjectsInput');
  }

  static get uploadPicture() {
    return cy.get('#uploadPicture');
  }

  static get address() {
    return cy.get('#currentAddress');
  }

  static get submitButton() {
    return cy.get('#submit');
  }
}

export default FormPage;