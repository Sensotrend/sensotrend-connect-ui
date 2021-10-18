/// <reference types="cypress" />

describe("EULA", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/eula");
  });

  it("All elements are rendered", () => {
    cy.get("header").should("be.visible");
    cy.get("#kayttoehdot").should("be.visible");

    cy.get("main").should("be.visible");
    cy.get("#eula").should("be.visible");
    cy.get("#tiivistelmä").should("be.visible");
    cy.get("#palvelunkuvaus").should("be.visible");
    cy.get("#yleisetkayttoehdot").should("be.visible");
    cy.get("#maksut").should("be.visible");
    cy.get("#yllapito").should("be.visible");
    cy.get("#tietojenkasittely").should("be.visible");
    cy.get("#virhetilanteet").should("be.visible");
    cy.get("#lopettaminen").should("be.visible");
    cy.get("main a[href='/connect/privacy']").should("be.visible");
    cy.get("main a[href='/connect/privacy#tietojenpoistaminen']").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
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
