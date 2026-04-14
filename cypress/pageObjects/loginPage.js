import { BasePage } from "./basePage";

export class LoginPage extends BasePage {
  static get notYetCustomerButton() {
    return cy.get("#newCustomerLink");
  }

  static get emailField() {
    return cy.get("#email");
  }

  static get passwordField() {
    return cy.get("#password");
  }

  static get loginButton() {
    return cy.get("#loginButton");
  }
}