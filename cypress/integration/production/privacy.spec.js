/// <reference types="cypress" />

describe("Privacy", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/privacy");
  });

  it("All elements are rendered", () => {
    cy.get("header");
    cy.get("#tietosuoja");

    cy.get("main");
    cy.get("#eula");
    cy.get("#mitatietojakeraamme");
    cy.get("#miksikeraammetietoja");
    cy.get("#mitenkeraammejakasittelemmetietoja");
    cy.get("#automaattinentietojenkeraaminen");
    cy.get("#mitenvarmistammehenkilotietojentietosuojan");
    cy.get("#oikeutesipalvelunkayttajana");
    cy.get("#tietojenpoistaminen");
    cy.get("#yhteystiedot");
    cy.get("#muutoksetjapaivitykset");
    cy.get("main a[href='mailto:privacy@sensotrend.com']");

    cy.get("footer");
    cy.get("footer a[href='/connect/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("Links work as expected", () => {
    cy.get("footer a[href='/connect/']").click();
    cy.url().should("contain", "/welcome");
    cy.go("back");

    cy.get("footer a[href='/']").click();
    cy.url().should("match", /sensotrend\.fi\/$/);
    cy.go("back");

    cy.get("footer a[href='/connect/eula']").click();
    cy.url().should("contain", "eula");
    cy.go("back");

    cy.get("footer a[href='/connect/privacy']").click();
    cy.url().should("contain", "privacy");
    cy.go("back");

    cy.get("footer a[href='/connect/instructions']").click();
    cy.url().should("contain", "instructions");
  });
});
