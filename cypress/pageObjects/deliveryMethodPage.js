import { BasePage } from "./basePage";

export class DeliveryMethodPage extends BasePage {

static selectDeliverySpeed(speed) {
  return cy.get(".mat-mdc-row")
    .contains(speed)
    .closest(".mat-mdc-row")
    .find(".mat-mdc-radio-button")
    .click();
}

  static get continueButton() {
    return cy.get("[aria-label='Proceed to delivery method selection']");
  }
}