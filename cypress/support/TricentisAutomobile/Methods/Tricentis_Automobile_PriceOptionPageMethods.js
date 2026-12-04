//import locator for this page
const priceOptionPageLocator = require("../Locators/Tricentis_Automobile_PriceOptionPageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");


//create the POM Class

class PriceOptionPage{

    //Test step 10: Select a Price Option on the Tricentis Automobile Insurance - Price Option Tab
    selectPriceOption(){
        return cy.get(priceOptionPageLocator.priceOptionUltimate).click();
    }


    //Test step 11: Click on the Next button on the Tricentis Automobile Insurance - Price Option Tab
    clickPriceOptionNextButton(){
        cy.get(priceOptionPageLocator.priceOptionNextButton).click();
    }
}

export default PriceOptionPage;