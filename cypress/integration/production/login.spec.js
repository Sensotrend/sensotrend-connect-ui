/// <reference types="cypress" />

// import { emailAddresses } from "../utils/emailAddresses.json";

// TODO: make cleaner: load this data from a file
const emailAddressess = {
  valid: [
    "email@example.com",
    "firstname.lastname@example.com",
    "email@subdomain.example.com",
    "1234567890@example.com",
    "email@example-one.com",
    "email@example.co.jp",
    "firstname-lastname@example.com",
  ],
  invalid: [
    "plainaddress",
    "#@%^%#$@#$@#.com",
    "@example.com",
    "email.example.com",
    "email@example@example.com",
    // FIXME: these invalid emails are not recognised as invalid:
    //"email.@example.com",
    //"email..email@example.com",
    //"email@example",
    //"email@example..com",
  ],
};

describe("Log in page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/login");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Kirjaudu");

    cy.get("main");
    cy.get("main").get("form");
    cy.get("#email");
    cy.get("#password");
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.contains("OK");
    cy.get("main a[href='/signin/reset']");
    cy.get("main a[href='/signin/signup']");

    cy.get("footer");
    cy.get("footer a[href='/signin/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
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

    emailAddressess.invalid.forEach((email) => {
      cy.get("#email").clear();
      cy.get("#email").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu");
    });

    cy.get("#email").clear();
    cy.get("#email").type("valid@email.com");
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Valid email syntax doesn't show errors", () => {
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");

    emailAddressess.valid.forEach((email) => {
      cy.get("#email").clear();
      cy.get("#email").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
    });

    cy.get("#email").clear();
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Password length errors show correctly", () => {
    cy.contains("Salasanassasi on vähintään 8 merkkiä").should("not.exist");

    cy.get("#password").focus().blur();
    cy.contains("Salasanassasi on vähintään 8 merkkiä");

    cy.get("#password").type("1234");
    cy.contains("Salasanassasi on vähintään 8 merkkiä");

    cy.get("#password").clear();
    cy.get("#password").type("12345678");
    cy.contains("Salasanassasi on vähintään 8 merkkiä").should("not.exist");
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

    cy.get("#email").type("invalidEmail").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("1234").blur();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("5678").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").clear();

    cy.get("#email").type("valid@email.com").blur();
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
    cy.get("#email").type("nonexisting@bogusUser.com");
    cy.get("#password").type("12345678");
    cy.contains("OK").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");

    cy.get("#email").clear();
    cy.get("#email").type("nonexisting@bogusUser.com");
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
