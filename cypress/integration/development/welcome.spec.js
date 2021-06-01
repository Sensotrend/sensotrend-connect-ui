/// <reference types="cypress" />

describe("Welcome page", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Tervetuloa").should("be.visible");
    cy.get("main").should("be.visible");
    cy.get("footer").should("be.visible");

    cy.contains("Aloitetaan").should("be.visible");
    cy.get("[target=instructions]").should("be.visible");

    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("Buttons work as expected", () => {
    cy.contains("Aloitetaan").click();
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
