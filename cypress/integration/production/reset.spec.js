/// <reference types="cypress" />

const emailAddresses = require("../../support/emailAddresses.json");

describe("Log in page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/reset");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Aseta uusi salasana").should("be.visible");

    cy.get("main").should("be.visible");
    cy.get("#email").should("be.visible");
    cy.contains("OK").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/signin/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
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

  it("Invalid email syntax shows errors correctly", () => {
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");

    emailAddresses.invalid.forEach((email) => {
      cy.get("#email").clear();
      cy.get("#email").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu");
    });

    cy.get("#email").clear();
    cy.get("#email").type(emailAddresses.valid[0]);
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Valid email syntax doesn't show errors", () => {
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");

    emailAddresses.valid.forEach((email) => {
      cy.get("#email").clear();
      cy.get("#email").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
    });

    cy.get("#email").clear();
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Submit button is disabled/enabled correctly", () => {
    cy.contains("OK").should("be.disabled");

    cy.get("#email").type(emailAddresses.invalid[0]).blur();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").type(emailAddresses.valid[0]).blur();
    cy.contains("OK").should("be.enabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
  });

  it("Input fields contain popup guidance texts", () => {
    cy.get("#email").should("have.attr", "title");
  });

  it("Valid email sends correct request and redirects to verify-page", () => {
    cy.intercept("POST", /\/api\/reset\/password/, (req) => {
      expect(req.body).to.include(encodeURIComponent(emailAddresses.valid[0]));
    });

    cy.get("#email").type(emailAddresses.valid[0]);
    cy.contains("OK").click();

    cy.url().should("contain", "/verify");
    cy.contains(emailAddresses.valid[0]);
  });
});
