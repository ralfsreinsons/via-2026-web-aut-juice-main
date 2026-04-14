import { BasePage } from "./basePage";

export class CreateAddressPage extends BasePage {
  static fillAddressForm(country, name, mobile, zip, address, city, state) {
    cy.get("[placeholder='Please provide a country.']").type(country);
    cy.get("[placeholder='Please provide a name.']").type(name);
    cy.get("[placeholder='Please provide a mobile number.']").type(mobile);
    cy.get("[placeholder='Please provide a ZIP code.']").type(zip);
    cy.get("#address").type(address);
    cy.get("[placeholder='Please provide a city.']").type(city);
    cy.get("[placeholder='Please provide a state.']").type(state);
  }

  static get submitButton() {
    return cy.get("#submitButton");
  }
}