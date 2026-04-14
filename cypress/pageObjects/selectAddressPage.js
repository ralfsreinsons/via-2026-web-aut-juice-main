import { BasePage } from "./basePage";
export class SelectAddressPage extends BasePage {
  static selectAddress(country) {
    return cy.get(".mat-mdc-row").contains(country).click();
  }
  static get continueButton() { return cy.get("[aria-label='Proceed to payment selection']"); }
}