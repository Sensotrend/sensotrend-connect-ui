/// <reference types="cypress" />

describe("Sign in page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/signin");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Tervetuloa").should("be.visible");
    cy.get("main").should("be.visible");
    cy.get("footer").should("be.visible");

    cy.contains("Kirjaudu sisään").should("be.visible");
    cy.contains("Rekisteröidy").should("be.visible");

    cy.get("footer a[href='/signin/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("Buttons work as expected", () => {
    cy.contains("Kirjaudu sisään").click();
    cy.url().should("contain", "/login");
    cy.go("back");

    cy.contains("Rekisteröidy").click();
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
