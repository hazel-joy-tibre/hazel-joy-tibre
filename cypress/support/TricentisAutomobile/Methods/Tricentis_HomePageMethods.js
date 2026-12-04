//import locator for this page
const homePageLocator = require("../Locators/Tricentis_HomePageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");

//create the POM Class

class HomePage{

//Test step 1: Verify the header of the Tricentis Home Page
verifyTricentisHomeHeader(){
  return cy.get(homePageLocator.homeNavAutomobile).should('contain.text', fixture.homeHeader_Automobile).should('be.visible'),
  cy.get(homePageLocator.homeNavTruck).should('contain.text', fixture.homeHeader_Truck).should('be.visible'),
  cy.get(homePageLocator.homeNavMotorcycle).should('contain.text', fixture.homeHeader_Motorcycle).should('be.visible'),
  cy.get(homePageLocator.homeNavCamper).should('contain.text', fixture.homeHeader_Camper).should('be.visible');
}

//Test step 2: Click on the Automobile tab on the Tricentis Home Page
clickAutomobileTab(){
cy.get(homePageLocator.homeNavAutomobile).click();
}

}
export default HomePage;