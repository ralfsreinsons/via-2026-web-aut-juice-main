import { HomePage } from "../pageObjects/homePage";
import { LoginPage } from "../pageObjects/loginPage";
import { RegistrationPage } from "../pageObjects/registrationPage";
import { BasketPage } from "../pageObjects/basketPage";
import { SelectAddressPage } from "../pageObjects/selectAddressPage";
import { DeliveryMethodPage } from "../pageObjects/deliveryMethodPage";
import { PaymentOptionsPage } from "../pageObjects/paymentOptionsPage";
import { OrderSummaryPage } from "../pageObjects/orderSummaryPage";
import { SavedAddressesPage } from "../pageObjects/savedAddressesPage";
import { CreateAddressPage } from "../pageObjects/createAddressPage";
import { SavedPaymentMethodsPage } from "../pageObjects/savedPaymentMethodsPage";


describe("Juice-shop scenarios", () => {
  context("Without auto login", () => {
    beforeEach(() => {
      HomePage.visit();
      HomePage.dismissButton.click();
      HomePage.meWantItButton.click();
    });

    it("Login", () => {


    });

    it("Registration", () => {
// Click Account button
    HomePage.accountButton.click()
    // Login button
    HomePage.loginButton.click()
    // Click "Not yet a customer?"
    LoginPage.notYetCustomerButton.click()

    // Find - how to generate random number in JS
    // Use that number to generate unique email address, e.g.: email_7584@ebox.com
    // Save that email address to some variable
    const email = `email_${Math.floor(Math.random() * 10000)}@ebox.com`;
    const password = 'randomPassword8_+';

    // Fill in email field
    RegistrationPage.emailField.type(email)
    // Fill in password field and repeat password field with same password
    RegistrationPage.passwordField.type(password)
    RegistrationPage.repeatPasswordField.type(password)

    // Click on Security Question menu
    RegistrationPage.securityQuestionDropdown.click();
    // Select "Name of your favorite pet?"
    RegistrationPage.dropdownMenuOptions.contains("Your favorite movie?").click();
    // Fill in answer
    RegistrationPage.securityAnswerField.type("Back to future");

    // Click Register button
    RegistrationPage.registerButton.click()

    // Set email value to previously created email
    LoginPage.emailField.type(email);
    // Set password value to previously used password value
    LoginPage.passwordField.type(password);
    // Click login button
    LoginPage.loginButton.click();

    // Click Account button
    HomePage.accountButton.click();
    // Validate that account name (with previously created email address) appears in the menu section
    HomePage.userProfileButton.should('contain.text', email);
    });
  });

  context("With auto login", () => {
    beforeEach(() => {
      cy.login("demo", "demo");
      HomePage.visit();
    });

    it("Search and validate Lemon", () => {

    // Click on search icon
    HomePage.searchIcon.click();
    
    // Search for Lemon
    HomePage.searchInput.type("Lemon{enter}");

    // Select the specific Lemon Juice card using its aria-label
    HomePage.lemonJuiceCard.click();

    // Validate the description text in the popup
    HomePage.productDialog.should("contain.text", "Sour but full of vitamins.");

    // Close the dialog
    HomePage.closeButton.click();
  });

it("Search 500ml", () => {
    // Create scenario - Search 500ml and validate cards
    // Click on search icon
    // Search for 500ml
    // Select a product card - Eggfruit Juice (500ml)
    // Validate that the card (should) contains "Now with even more exotic flavour."
    // Close the card
    // Select a product card - Lemon Juice (500ml)
    // Validate that the card (should) contains "Sour but full of vitamins."
    // Close the card
    // Select a product card - Strawberry Juice (500ml)
    // Validate that the card (should) contains "Sweet & tasty!"

    HomePage.searchIcon.click();
    HomePage.searchInput.type("500ml{enter}");

    // 1. Eggfruit Juice
    HomePage.selectProductByName("Eggfruit Juice");
    HomePage.productDialog.should("contain.text", "Now with even more exotic flavour.");
    HomePage.closeButton.click();
    HomePage.productDialog.should('not.exist');

    // 2. Lemon Juice
    HomePage.selectProductByName("Lemon Juice");
    HomePage.productDialog.should("contain.text", "Sour but full of vitamins.");
    HomePage.closeButton.click();
    HomePage.productDialog.should('not.exist');

    // 3. Strawberry Juice
    HomePage.selectProductByName("Strawberry Juice");
    HomePage.productDialog.should("contain.text", "Sweet & tasty!");
    HomePage.closeButton.click();
  });

it("Read review", () => {
    // Create scenario - Read a review
    // Click on search icon
    // Search for King
    // Select a product card - OWASP Juice Shop "King of the Hill" Facemask
    // Click expand reviews button/icon (wait for reviews to appear)
    // Validate review - K33p5 y0ur ju1cy 5plu773r 70 y0ur53lf!
    HomePage.searchIcon.click();
    HomePage.searchInput.type("King{enter}");
    HomePage.selectProductByName("King of the Hill");
    HomePage.productDialog.should('be.visible');
    HomePage.reviewsExpansionPanel.click();
    cy.contains('K33p5 y0ur ju1cy 5plu773r 70 y0ur53lf!', {timeout:1000}).should('be.visible');
});




it("Add a review", () => {
      // Create scenario - Add a review
    // Click on search icon
    // Search for Raspberry
    // Select a product card - Raspberry Juice (1000ml)
    // Type in review - "Tastes like metal"
    // Click Submit
    // Click expand reviews button/icon (wait for reviews to appear)
    // Validate review -  "Tastes like metal"

    // 1. Search for Raspberry
    HomePage.searchIcon.click();
    HomePage.searchInput.type("Raspberry{enter}");

    // 2. Select Raspberry Juice (1000ml)
    HomePage.selectProductByName("Raspberry Juice");

    // 3. Type in review - "Tastes like metal"

    HomePage.productDialog.should('be.visible');
    HomePage.reviewInput.type("Tastes like metal");

    // 4. Click Submit
    HomePage.submitButton.click();

    // 5. Expand reviews to see the new one
    HomePage.reviewsExpansionPanel.click();


    cy.contains("Tastes like metal").should("be.visible");
});



it("Validate product card amount", () => {
    // Create scenario - Validate product card amount
    // Validate that the default amount of cards is 12
    // Change items per page (at the bottom of page) to 24
    // Validate that the amount of cards is 24
    // Change items per page (at the bottom of page) to 36
    // Validate that the amount of cards is 35

// 1. Initial check
    HomePage.productCards.should("have.length", 12);
    HomePage.itemsPerPageDropdown.click({ force: true });


    cy.get("mat-option").contains("24").click({ force: true });
  
    HomePage.productCards.should("have.length", 24);


    cy.wait(500); 
    HomePage.itemsPerPageDropdown.click({ force: true });
    
    // Click 36
    cy.get("mat-option").contains("36").click({ force: true });
   
    HomePage.productCards.should("have.length", 36);
});


it("Buy Girlie T-shirt", () => {
    // Create scenario - Buy Girlie T-shirt
    // Click on search icon
    // Search for Girlie
    // Add to basket "Girlie"
    // Click on "Your Basket" button
    // Create page object - BasketPage
    // Click on "Checkout" button
    // Create page object - SelectAddressPage
    // Select address containing "United Fakedom"
    // Click Continue button
    // Create page object - DeliveryMethodPage
    // Select delivery speed Standard Delivery
    // Click Continue button
    // Create page object - PaymentOptionsPage
    // Select card that ends with "5678"
    // Click Continue button
    // Create page object - OrderSummaryPage
    // Click on "Place your order and pay"
    // Create page object - OrderCompletionPage
    // Validate confirmation - "Thank you for your purchase!"


    // 1. Search and Add to Basket
    HomePage.searchIcon.click();
    HomePage.searchInput.type("Girlie{enter}");
    HomePage.addToBasket("Girlie");
    
    // 2. Go to Basket
    HomePage.basketButton.click();
    BasketPage.checkoutButton.click();

    // 3. Address Selection
    SelectAddressPage.selectAddress("United Fakedom");
    SelectAddressPage.continueButton.click();

    // 4. Delivery Method
    DeliveryMethodPage.selectDeliverySpeed("Standard Delivery");
    DeliveryMethodPage.continueButton.click();

    // 5. Payment Selection
    PaymentOptionsPage.selectCard("5678");
    PaymentOptionsPage.continueButton.click();


    OrderSummaryPage.placeOrderButton.click();


    cy.get(".confirmation").should("contain.text", "Thank you for your purchase!");
});


    it("Add address", () => {
    // Create scenario - Add address
    // Click on Account
    // Click on Orders & Payment
    // Click on My saved addresses
    // Create page object - SavedAddressesPage
    // Click on Add New Address
    // Create page object - CreateAddressPage
    // Fill in the necessary information
    // Click Submit button
    // Validate that previously added address is visible

    HomePage.accountButton.click();
    HomePage.ordersPaymentButton.click();
    HomePage.savedAddressesButton.click();


    SavedAddressesPage.addNewAddressButton.click();

  
    const uniqueName = "Tester " + Math.random().toString(36).substring(7);
    CreateAddressPage.fillAddressForm(
        "United Fakedom",
        uniqueName,
        "1234567890",
        "12345",
        "123 Fake Street",
        "Faketon",
        "Fakeshire"
    );
    CreateAddressPage.submitButton.click();

    // contains the name
    SavedAddressesPage.addressTable.should("contain", uniqueName);
});


it("Add payment option", () => {

    // Create scenario - Add payment option
    // Click on Account
    // Click on Orders & Payment
    // Click on My payment options
    // Create page object - SavedPaymentMethodsPage
    // Click Add new card
    // Fill in Name
    // Fill in Card Number
    // Set expiry month to 7
    // Set expiry year to 2090
    // Click Submit button
    // Validate that the card shows up in the list

    // 1. Navigation
    HomePage.accountButton.click();
    HomePage.ordersPaymentButton.should('be.visible').click();
    HomePage.savedPaymentButton.should('be.visible').click();


    const cardName = "Card " + Math.random().toString(36).substring(7);
    
    SavedPaymentMethodsPage.addNewCardButton.click();
    
    cy.get("input[type='text']").eq(1).type(cardName);
    cy.get("input[type='number']").type("1234567812345678");
    
  
    cy.get("select").eq(0).select("7");    // Month
    cy.get("select").eq(1).select("2090"); // Year
    
    SavedPaymentMethodsPage.submitButton.click();


    SavedPaymentMethodsPage.paymentTable.should("contain", cardName);
    SavedPaymentMethodsPage.paymentTable.should("contain", "5678");
});

  });
});
