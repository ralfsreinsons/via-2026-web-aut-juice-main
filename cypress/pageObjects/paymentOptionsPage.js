import { BasePage } from "./basePage";
export class PaymentOptionsPage extends BasePage {
static selectCard(lastFourDigits) {
  return cy.get(".mat-mdc-row")
    .contains(lastFourDigits)
    .closest(".mat-mdc-row")
    .find(".mat-mdc-radio-button")
    .click();
}
  static get continueButton() { return cy.get("[aria-label='Proceed to review']"); }
}