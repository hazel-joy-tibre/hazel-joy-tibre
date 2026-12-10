//Test step 1: Verify the header of the Tricentis Home Page
//Test step 2: Click on the Automobile tab on the Tricentis Home Page
//Test step 3: Validate the header of the Tricentis Automobile Insurance Page
//Test step 4: Populate the Vehicle Data Form on the Tricentis Automobile Insurance - Vehicle Data Tab
//Test step 5: Click on the Next button on the Tricentis Automobile Insurance - Vehicle Data Tab
//Test step 6: Populate the Insurant Data Form on the Tricentis Automobile Insurance - Insurant Data Tab
//Test step 7: Click on the Next button on the Tricentis Automobile Insurance - Insurant Data Tab
//Test step 8: Populate the Product Data Form on the Tricentis Automobile Insurance - Product Data Tab
//Test step 9: Click on the Next button on the Tricentis Automobile Insurance - Product Data Tab
//Test step 10: Select a Price Option on the Tricentis Automobile Insurance - Price Option Tab
//Test step 11: Click on the Next button on the Tricentis Automobile Insurance - Price Option Tab
//Test step 12: Populate the Send Quote Form on the Tricentis Automobile Insurance - Send Quote Tab
//Test step 13: Click on the Send button on the Tricentis Automobile Insurance - Send Quote Tab
//Test step 14: Validate the success message on the Tricentis Automobile Insurance - Send Quote Tab
//Test step 15: Click on the Success Message - OK button on the Tricentis Automobile Insurance - Send Quote Tab


/// <reference types="cypress" />

//import the methods
import HomePage from "../support/TricentisAutomobile/Methods/Tricentis_HomePageMethods";
import VehicleDataPage from "../support/TricentisAutomobile/Methods/Tricentis_Automobile_VehicleDataPageMethods";
import InsurantDataPage from "../support/TricentisAutomobile/Methods/Tricentis_Automobile_InsurantDataPageMethods";
import ProductDataPage from "../support/TricentisAutomobile/Methods/Tricentis_Automobile_ProductDataPageMethods";
import PriceOptionPage from "../support/TricentisAutomobile/Methods/Tricentis_Automobile_PriceOptionPageMethods";
import SendQuotePage from "../support/TricentisAutomobile/Methods/Tricentis_Automobile_SendQuotePageMethods";
const fixture = require ("../fixtures/TricentisAutomobileFixture.json");

const home = new HomePage();
const vehicleData = new VehicleDataPage();
const insurantData = new InsurantDataPage();
const productData = new ProductDataPage();
const priceOption = new PriceOptionPage();
const sendQuote = new SendQuotePage();

describe ('finalTricentisE2ERun', function(){
    before(function () {
        cy.visit("https://sampleapp.tricentis.com/101/");
        cy.log("TestName: Successful purchase of items");
        cy.log("Author: hazel.joy.tibre");
    });


//Test step 1: Verify the header of the Tricentis Home Page
 it('Step1: Verify the header of the Tricentis Home Page',function(){
    //using const functionality
    home.verifyTricentisHomeHeader();
 })

//Test step 2: Click on the Automobile tab on the Tricentis Home Page
 it('Step2: Click on the Automobile tab on the Tricentis Home Page',function(){
    //using const functionality
    home.clickAutomobileTab();
 })

//Test step 3: Validate the header of the Tricentis Automobile Insurance Page
    it('Step3: Validate the header of the Tricentis Automobile Insurance Page',function(){
    //using const functionality
    vehicleData.validateAutomobileHeader();
 })

//Test step 4: Populate the Vehicle Data Form on the Tricentis Automobile Insurance - Vehicle Data Tab
    it('Step4: Populate the Vehicle Data Form',function(){
    //using const functionality
    vehicleData.populateVehicleDataForm();
    cy.wait(3000); // Wait for 3 seconds to allow the form to be populated
 })

//Test step 5: Click on the Next button on the Tricentis Automobile Insurance - Vehicle Data Tab
    it('Step5: Click on the Next button on the Vehicle Data Tab',function(){
    //using const functionality
    vehicleData.clickVehicleNextButton();
 })

//Test step 6: Populate the Insurant Data Form on the Tricentis Automobile Insurance - Insurant Data Tab
    it('Step6: Populate the Insurant Data Form',function(){
    //using const functionality
    insurantData.populateInsurantDataForm();
    cy.wait(3000); // Wait for 3 seconds to allow the form to be populated
 })

//Test step 7: Click on the Next button on the Tricentis Automobile Insurance - Insurant Data Tab
    it('Step7: Click on the Next button on the Insurant Data Tab',function(){
    //using const functionality
    insurantData.clickInsurantNextButton();
 })

//Test step 8: Populate the Product Data Form on the Tricentis Automobile Insurance - Product Data Tab
    it('Step8: Populate the Product Data Form',function(){
    //using const functionality
    productData.populateProductDataForm();
    cy.wait(3000); // Wait for 3 seconds to allow the form to be populated
 })

//Test step 9: Click on the Next button on the Tricentis Automobile Insurance - Product Data Tab
    it('Step9: Click on the Next button on the Product Data Tab',function(){
    //using const functionality
    productData.clickProductNextButton();
 })

//Test step 10: Select a Price Option on the Tricentis Automobile Insurance - Price Option Tab
    it('Step10: Select a Ultimate in the Price Option',function(){
    //using const functionality
    priceOption.selectPriceOption();
    cy.wait(2000); // Wait for 2 seconds to allow the selection to be registered
 })

//Test step 11: Click on the Next button on the Tricentis Automobile Insurance - Price Option Tab
    it('Step11: Click on the Next button on the Price Option Tab',function(){
    //using const functionality
    priceOption.clickPriceOptionNextButton();
 })

//Test step 12: Populate the Send Quote Form on the Tricentis Automobile Insurance - Send Quote Tab
    it('Step12: Populate the Send Quote Form',function(){
    //using const functionality
    sendQuote.populateSendQuoteForm();
    cy.wait(3000); // Wait for 3 seconds to allow the form to be populated
 })

//Test step 13: Click on the Send button on the Tricentis Automobile Insurance - Send Quote Tab
    it('Step13: Click on the Send button on the Send Quote Tab',function(){
    //using const functionality
    sendQuote.clickSendQuoteSendButton();
    cy.wait(3000); // Wait for 3 seconds to allow the success message to appear
 })

//Test step 14: Validate the success message on the Tricentis Automobile Insurance - Send Quote Tab
    it('Step14: Validate the success message on the Send Quote Tab',function(){
    //using const functionality
    sendQuote.validateSendQuoteSuccessMessage();
 })

//Test step 15: Click on the Success Message - OK button on the Tricentis Automobile Insurance - Send Quote Tab
    it('Step15: Click on the Success Message - OK button on the Send Quote Tab',function(){
    //using const functionality
    sendQuote.clickSendQuoteSuccessOkButton();
 })
})