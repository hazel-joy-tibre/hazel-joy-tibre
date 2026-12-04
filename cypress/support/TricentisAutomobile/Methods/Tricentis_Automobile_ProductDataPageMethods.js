//import locator for this page
const productDataPageLocator = require("../Locators/Tricentis_Automobile_ProductDataPageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");


//create the POM Class

class ProductDataPage{

    //Test step 8: Populate the Product Data Form on the Tricentis Automobile Insurance - Product Data Tab
    populateProductDataForm(){
        return cy.get(productDataPageLocator.productStartDate).type(fixture.automobile_Product_StartDate),
        cy.get(productDataPageLocator.productInsuranceSum).select(fixture.automobile_Product_InsuranceSum),
        cy.get(productDataPageLocator.productMeritRating).select(fixture.automobile_Product_MeritRating),
        cy.get(productDataPageLocator.productDamageInsurance).select(fixture.automobile_Product_DamageInsurance),
        cy.get(productDataPageLocator.productOptionalProducts_Legal).check({ force: true }).should('be.checked'),
        cy.get(productDataPageLocator.productCourtesyCar).select(fixture.automobile_Product_CourtesyCar);  
    }

    //Test step 9: Click on the Next button on the Tricentis Automobile Insurance - Product Data Tab
    clickProductNextButton(){
        cy.get(productDataPageLocator.productNextButton).click();
    }
}

export default ProductDataPage;