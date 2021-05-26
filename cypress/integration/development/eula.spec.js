/// <reference types="cypress" />

describe("EULA", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/eula");
  });

  it("All elements are rendered", () => {
    cy.get("header");
    cy.get("#kayttoehdot");

    cy.get("main");
    cy.get("#eula");
    cy.get("#tiivistelmä");
    cy.get("#palvelunkuvaus");
    cy.get("#yleisetkayttoehdot");
    cy.get("#maksut");
    cy.get("#yllapito");
    cy.get("#tietojenkasittely");
    cy.get("#virhetilanteet");
    cy.get("#lopettaminen");
    cy.get("main a[href='/connect/privacy']");
    cy.get("main a[href='/connect/privacy#tietojenpoistaminen']");

    cy.get("footer");
    cy.get("footer a[href='/connect/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("Links work as expected", () => {
    cy.get("main a[href='/connect/privacy']").click();
    cy.url().should("contain", "/privacy");
    cy.get("#tietosuoja");
    cy.go("back");

    cy.get("main a[href='/connect/privacy#tietojenpoistaminen']").click();
    cy.url().should("contain", "/privacy");
    cy.get("#tietojenpoistaminen");
    cy.go("back");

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
