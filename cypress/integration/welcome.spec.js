/// <reference types="cypress" />

describe("Welcome page", () => {
  beforeEach(() => {
    cy.visit("/connect");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Tervetuloa");
    cy.get("main");
    cy.get("footer");

    cy.get(".primary.button");
    cy.get("[target=instructions]");

    cy.get("[href='/connect/']");
    cy.get("[href='/']");
    cy.get("[href='/connect/eula']");
    cy.get("[href='/connect/privacy']");
    cy.get("[href='/connect/instructions']");
  });

  it("Buttons work as expected", () => {
    cy.get(".primary.button").click();
    cy.url().should("contain", "/signin");
    cy.go("back");

    cy.get("[target=instructions]")
      .should("have.attr", "href", "/connect/instructions/sensotrend-connect")
      .should("have.attr", "target", "instructions")
      .should("have.attr", "rel", "noopener noreferrer")
      .then((link) => {
        cy.request(link.prop("href")).its("status").should("eq", 200);
      });
  });

  it("Links work as expected", () => {
    cy.get("[href='/connect/']").click();
    cy.url().should("contain", "/welcome");
    cy.go("back");

    cy.get("[href='/']").click();
    cy.url().should("match", /sensotrend\.fi\/$/);
    cy.go("back");

    cy.get("[href='/connect/eula']").click();
    cy.url().should("contain", "eula");
    cy.go("back");

    cy.get("[href='/connect/privacy']").click();
    cy.url().should("contain", "privacy");
    cy.go("back");

    cy.get("[href='/connect/instructions']").click();
    cy.url().should("contain", "instructions");
  });
});
