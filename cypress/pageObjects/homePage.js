import { BasePage } from "../pageObjects/basePage";
import { SavedAddressesPage } from "../pageObjects/savedAddressesPage";
import { CreateAddressPage } from "../pageObjects/createAddressPage";



export class HomePage extends BasePage {
  static get url() {
    return "/#/";
  }

  static get dismissButton() {
    return cy.get("[aria-label='Close Welcome Banner']");
  }

  static get meWantItButton() {
    return cy.get("[aria-label='dismiss cookie message']");
  }

  static get accountButton() {
    return cy.get("#navbarAccount");
  }

  static get loginButton() {
    return cy.get("#navbarLoginButton");
  }

  static get userMenu() {
    return cy.get(".mat-menu-content");
  }

  static get userProfileButton() {
    return cy.get("button[aria-label='Go to user profile'] span"); 

  }
  static get searchIcon(){
    return cy.get('#searchQuery')
  }
  static get searchInput() {
    return cy.get("#mat-input-1");
  }

static get lemonJuiceCard() {

  return cy.get('.mat-mdc-tooltip-trigger.product');
  }

static selectProductByName(name) {
  // Finds the element with class 'item-name' that contains your juice name
  return cy.get(".item-name").contains(name).click();
}

  // The dialog/popup that appears
static get productDialog() {
    return cy.get('.mat-mdc-dialog-container:visible');
  }

  // The close button on that dialog
  static get closeButton() {
    return cy.get('[aria-label="Close Dialog"]');
  }
  static get reviewsExpansionPanel() {
 
  return cy.get("mat-expansion-panel-header").contains("Reviews");
}

static get reviewInput() {
  return cy.get('textarea[aria-label="Text field to review a product"]');
}


static get submitButton() {
  return cy.get('#submitButton');
}

// select cards 
static get productCards() {
  return cy.get(".mat-mdc-card");
}


static get itemsPerPageDropdown() {

  return cy.get('.mat-mdc-paginator-page-size-select .mat-mdc-select-trigger');
}

static getSelectionOption(amount) {
  // This finds the option in the popup overlay
  return cy.get('mat-option').contains(amount);
}

static get basketButton() {

  return cy.get('button[routerlink="/basket"]');

}
static addToBasket(itemName) {
  return cy.get(".mat-mdc-card").contains(itemName)
    .parents(".mat-mdc-card")
    .find("[aria-label='Add to Basket']").click();
}

static get accountButton() { 
    return cy.get("#navbarAccount"); 
  }

  static get ordersPaymentButton() { 
    return cy.get('button[aria-label="Show Orders and Payment Menu"]'); 
  }

  static get savedAddressesButton() { 
    return cy.get('button[aria-label="Go to saved address page"]'); 
  }

  static get savedPaymentButton() { 
  return cy.get('button[aria-label="Go to saved payment methods page"]'); 
}
  
}
