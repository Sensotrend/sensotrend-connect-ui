/// <reference types="cypress" />

const emailAddresses = require("../../support/emailAddresses.json");

describe("Log in page", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/login");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Kirjaudu").should("be.visible");

    cy.get("main").should("be.visible");
    cy.get("main").get("form").should("be.visible");
    cy.get("#email").should("be.visible");
    cy.get("#password").should("be.visible");
    cy.get("form button.input-decoration").should("be.visible").contains("Näytä salasana");
    cy.contains("OK").should("be.visible");
    cy.get("main a[href='/signin/reset']").should("be.visible");
    cy.get("main a[href='/signin/signup']").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/signin/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("Links work as expected", () => {
    cy.get("main a[href='/signin/reset']").click();
    cy.url().should("contain", "/reset");
    cy.go("back");

    cy.get("main a[href='/signin/signup']").click();
    cy.url().should("contain", "/signup");
    cy.go("back");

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

  it("Password length errors show correctly", () => {
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä").should("not.exist");

    cy.get("#password").focus().blur();
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä");

    cy.get("#password").type("1234");
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä");

    cy.get("#password").clear();
    cy.get("#password").type("12345678");
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä").should("not.exist");
  });

  it("Show/hide password -button works correctly", () => {
    cy.get("#password").clear();
    cy.get("#password").type("ShouldBeVisible");
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.get("#password").should("have.attr", "type", "password");

    cy.get("form button.input-decoration").click();
    cy.get("form button.input-decoration").contains("Piilota salasana");
    cy.get("#password").should("have.attr", "type", "text");

    cy.get("form button.input-decoration").click();
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.get("#password").should("have.attr", "type", "password");

    cy.contains("Salasanassa on oltava vähintään 8 merkkiä").should("not.exist");
  });

  it("Submit button is disabled/enabled correctly", () => {
    cy.contains("OK").should("be.disabled");

    cy.get("#email").type(emailAddresses.invalid[0]).blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("1234").blur();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("5678").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").clear();

    cy.get("#email").type(emailAddresses.valid[0]).blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("validPassword").blur();
    cy.contains("OK").should("be.enabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").clear();
    cy.contains("OK").should("be.disabled");
  });

  it("Input fields contain popup guidance texts", () => {
    cy.get("#email").should("have.attr", "title");
    cy.get("#password").should("have.attr", "title");
  });

  it("Nonexisting credentials don't allow login and show error", () => {
    cy.get("#email").type(emailAddresses.nonExisting);
    cy.get("#password").type("12345678");
    cy.contains("OK").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");

    cy.get("#email").clear();
    cy.get("#email").type(emailAddresses.nonExisting);
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.").should("not.exist");
    cy.contains("OK").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");

    cy.get("#password").clear();
    cy.get("#password").type("12345678");
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.").should("not.exist");
    cy.contains("OK").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");
  });
});
