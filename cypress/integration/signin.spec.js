/// <reference types="cypress" />

describe("Sign in page", () => {
  beforeEach(() => {
    cy.visit("/signin/signin");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Tervetuloa");
    cy.get("main");
    cy.get("footer");

    cy.get(".primary.button").contains("Kirjaudu sisään");
    cy.get(".primary.button").contains("Rekisteröidy");

    cy.get("footer a[href='/signin/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("Buttons work as expected", () => {
    cy.get(".primary.button").contains("Kirjaudu sisään").click();
    cy.url().should("contain", "/login");
    cy.go("back");

    cy.get(".primary.button").contains("Rekisteröidy").click();
    cy.url().should("contain", "/signup");
    cy.go("back");
  });

  it("Links work as expected", () => {
    cy.get("footer a[href='/signin/']").click();
    cy.url().should("contain", "/signin");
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
