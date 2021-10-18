/// <reference types="cypress" />

describe("Privacy", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/privacy");
  });

  it("All elements are rendered", () => {
    cy.get("header").should("be.visible");
    cy.get("#tietosuoja").should("be.visible");

    cy.get("main").should("be.visible");
    cy.get("#eula").should("be.visible");
    cy.get("#mitatietojakeraamme").should("be.visible");
    cy.get("#miksikeraammetietoja").should("be.visible");
    cy.get("#mitenkeraammejakasittelemmetietoja").should("be.visible");
    cy.get("#automaattinentietojenkeraaminen").should("be.visible");
    cy.get("#mitenvarmistammehenkilotietojentietosuojan").should("be.visible");
    cy.get("#oikeutesipalvelunkayttajana").should("be.visible");
    cy.get("#tietojenpoistaminen").should("be.visible");
    cy.get("#yhteystiedot").should("be.visible");
    cy.get("#muutoksetjapaivitykset").should("be.visible");
    cy.get("main a[href='mailto:privacy@sensotrend.com']").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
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
