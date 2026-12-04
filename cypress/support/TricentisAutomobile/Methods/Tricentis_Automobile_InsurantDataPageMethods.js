//import locator for this page
const insurantDataPageLocator = require("../Locators/Tricentis_Automobile_InsurantDataPageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");


//create the POM Class

class InsurantDataPage{

    //Test step 6: Populate the Insurant Data Form on the Tricentis Automobile Insurance - Insurant Data Tab
    populateInsurantDataForm(){
        return cy.get(insurantDataPageLocator.insurantFirstName).type(fixture.automobile_Insurant_FirstName),
        cy.get(insurantDataPageLocator.insurantLastName).type(fixture.automobile_Insurant_LastName),
        cy.get(insurantDataPageLocator.insurantBirthDate).type(fixture.automobile_Insurant_BirthDate),
        cy.get(insurantDataPageLocator.insurantGenderFemale).check({ force: true }).should('be.checked'),
        cy.get(insurantDataPageLocator.insurantStreetAddress).type(fixture.automobile_Insurant_StreetAddress),
        cy.get(insurantDataPageLocator.insurantCountry).select(fixture.automobile_Insurant_Country),
        cy.get(insurantDataPageLocator.insurantZipCode).type(fixture.automobile_Insurant_ZipCode),
        cy.get(insurantDataPageLocator.insurantCity).type(fixture.automobile_Insurant_City),
        cy.get(insurantDataPageLocator.insurantOccupation).select(fixture.automobile_Insurant_Occupation),
        cy.get(insurantDataPageLocator.insurantHobbiesSpeeding).check({ force: true }).should('be.checked'),
        cy.get(insurantDataPageLocator.insurantHobbiesSkydiving).check({ force: true }).should('be.checked');  
    }

    //Test step 7: Click on the Next button on the Tricentis Automobile Insurance - Insurant Data Tab
    clickInsurantNextButton(){
        cy.get(insurantDataPageLocator.insurantNextButton).click();
    }
}

export default InsurantDataPage;