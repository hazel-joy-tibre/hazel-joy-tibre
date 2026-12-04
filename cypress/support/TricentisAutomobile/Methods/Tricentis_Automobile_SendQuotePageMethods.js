//import locator for this page
const sendQuotePageLocator = require("../Locators/Tricentis_Automobile_SendQuotePageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");


//create the POM Class

class SendQuotePage{

    //Test step 12: Populate the Send Quote Form on the Tricentis Automobile Insurance - Send Quote Tab
    populateSendQuoteForm(){
        return cy.get(sendQuotePageLocator.sendQuoteEmail).type(fixture.automobile_SendQuote_Email),
        cy.get(sendQuotePageLocator.sendQuoteUsername).type(fixture.automobile_SendQuote_Username),
        cy.get(sendQuotePageLocator.sendQuotePassword).type(fixture.automobile_SendQuote_Password),
        cy.get(sendQuotePageLocator.sendQuoteConfirmPassword).type(fixture.automobile_SendQuote_ConfirmPassword);
    }

    //Test step 13: Click on the Send button on the Tricentis Automobile Insurance - Send Quote Tab
    clickSendQuoteSendButton(){
        cy.get(sendQuotePageLocator.sendQuoteSendButton).click();
    }

    //Test step 14: Validate the success message on the Tricentis Automobile Insurance - Send Quote Tab
    validateSendQuoteSuccessMessage(){
        return cy.get(sendQuotePageLocator.sendQuoteSuccessMessage).should('contain.text', fixture.automobile_SendQuote_SuccessMessage).should('be.visible');
    }

    //Test step 15: Click on the Success Message - OK button on the Tricentis Automobile Insurance - Send Quote Tab
    clickSendQuoteSuccessOkButton(){
        cy.get(sendQuotePageLocator.sendQuoteSuccessOkButton).click();
    }
}

export default SendQuotePage;