import { BasePage } from "./basePage";

export class SavedPaymentMethodsPage extends BasePage {
  // Selectors for the expansion panel and form
  static get addNewCardButton() { return cy.get("#mat-expansion-panel-header-0"); }
  static get nameInput() { return cy.get("#mat-input-14"); } // Note: IDs might shift, but these are common
  static get cardNumberInput() { return cy.get("#mat-input-15"); }
  static get expiryMonthDropdown() { return cy.get("#mat-input-16"); }
  static get expiryYearDropdown() { return cy.get("#mat-input-17"); }
  static get submitButton() { return cy.get("#submitButton"); }

  static get paymentTable() { return cy.get("mat-table"); }

  static addNewCard(name, cardNumber, month, year) {
    this.addNewCardButton.click();
    cy.get("#mat-input-14").type(name);
    cy.get("#mat-input-15").type(cardNumber);
    cy.get("#mat-input-16").select(month); // Standard HTML select
    cy.get("#mat-input-17").select(year);  // Standard HTML select
    this.submitButton.click();
  }
}