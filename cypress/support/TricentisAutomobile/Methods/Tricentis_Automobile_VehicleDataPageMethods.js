//import locator for this page
const vehicleDataPageLocator = require("../Locators/Tricentis_Automobile_VehicleDataPageLocators.json");
//are there data needed? if yes, then import the fixture
const fixture = require ("../../../fixtures/TricentisAutomobileFixture.json");


//create the POM Class

class VehicleDataPage{

    //Test step 3: Validate the header of the Tricentis Automobile Insurance Page
    validateAutomobileHeader(){
       return cy.get(vehicleDataPageLocator.automobileHeader_Vehicle).should('contain.text', fixture.automobileHeader_Vehicle).should('be.visible'),
       cy.get(vehicleDataPageLocator.automobileHeader_Insurant).should('contain.text', fixture.automobileHeader_Insurant).should('be.visible'),
       cy.get(vehicleDataPageLocator.automobileHeader_Product).should('contain.text', fixture.automobileHeader_Product).should('be.visible'),
       cy.get(vehicleDataPageLocator.automobileHeader_Price).should('contain.text', fixture.automobileHeader_Price).should('be.visible'),
       cy.get(vehicleDataPageLocator.automobileHeader_SendQuote).should('contain.text', fixture.automobileHeader_SendQuote).should('be.visible');
    }
    
    //Test step 4: Populate the Vehicle Data Form on the Tricentis Automobile Insurance - Vehicle Data Tab
    populateVehicleDataForm(){
        return cy.get(vehicleDataPageLocator.vehicleMakeSelector).select(fixture.automobile_Vehicle_Make),
        cy.get(vehicleDataPageLocator.vehicleEnginePerformance).type(fixture.automobile_Vehicle_EnginePerformance),
        cy.get(vehicleDataPageLocator.vehicleDateOfManufacture).type(fixture.automobile_Vehicle_DateOfManufacture),
        cy.get(vehicleDataPageLocator.vehicleNumberOfSeatsSelector).select(fixture.automobile_Vehicle_NumberOfSeats),
        cy.get(vehicleDataPageLocator.vehicleFuelTypeSelector).select(fixture.automobile_Vehicle_FuelType),
        cy.get(vehicleDataPageLocator.vehicleListPrice).type(fixture.automobile_Vehicle_ListPrice),
        cy.get(vehicleDataPageLocator.vehicleLicensePlateNumber).type(fixture.automobile_Vehicle_LicensePlateNumber),
        cy.get(vehicleDataPageLocator.vehicleAnnualMileage).type(fixture.automobile_Vehicle_AnnualMileage);
    }

    //Test step 5: Click on the Next button on the Tricentis Automobile Insurance - Vehicle Data Tab
    clickVehicleNextButton(){
        cy.get(vehicleDataPageLocator.vehicleNextButton).click();
    }
}

export default VehicleDataPage;