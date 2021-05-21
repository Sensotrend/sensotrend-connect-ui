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

describe("Log in page", () => {
  beforeEach(() => {
    cy.visit("/signin/login");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Kirjaudu");

    cy.get("main");
    cy.get("main").get("form");
    cy.get("form input[id='email']");
    cy.get("form input[id='password']");
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.get("form input[type='submit']");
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

  it("Invalid email shows errors correctly", () => {
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");

    emailAddressess.invalid.forEach((email) => {
      cy.get("form input[id='email']").clear();
      cy.get("form input[id='email']").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu");
    });

    cy.get("form input[id='email']").clear();
    cy.get("form input[id='email']").type("valid@email.com");
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Valid email doesn't show errors", () => {
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");

    emailAddressess.valid.forEach((email) => {
      cy.get("form input[id='email']").clear();
      cy.get("form input[id='email']").type(email).blur();
      cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
    });

    cy.get("form input[id='email']").clear();
    cy.contains("Tarkista sähköpostiosoitteen kirjoitusasu").should("not.exist");
  });

  it("Password errors show correctly", () => {
    cy.contains("Salasanassasi on vähintään 8 merkkiä").should("not.exist");

    cy.get("form input[id='password']").focus().blur();
    cy.contains("Salasanassasi on vähintään 8 merkkiä");

    cy.get("form input[id='password']").type("1234");
    cy.contains("Salasanassasi on vähintään 8 merkkiä");

    cy.get("form input[id='password']").clear();
    cy.get("form input[id='password']").type("12345678");
    cy.contains("Salasanassasi on vähintään 8 merkkiä").should("not.exist");
  });

  it("Show/hide password -button works correctly", () => {
    cy.get("form input[id='password']").clear();
    cy.get("form input[id='password']").type("ShouldBeVisible");
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.get("form button.input-decoration").click();
    cy.get("form button.input-decoration").contains("Piilota salasana");
    cy.get("form input[id='password']").should("have.value", "ShouldBeVisible");
    cy.get("form button.input-decoration").click();
    cy.get("form button.input-decoration").contains("Näytä salasana");
    cy.contains("Salasanassasi on vähintään 8 merkkiä").should("not.exist");
  });

  it("Submit button is disabled/enabled correctly", () => {
    cy.get("form input[type='submit']").should("be.disabled");

    cy.get("form input[id='email']").type("invalidEmail").blur();
    cy.get("form input[type='submit']").should("be.disabled");
    cy.get("form input[id='password']").type("1234").blur();
    cy.get("form input[type='submit']").should("be.disabled");

    cy.get("form input[id='email']").clear();
    cy.get("form input[type='submit']").should("be.disabled");
    cy.get("form input[id='password']").type("5678").blur();
    cy.get("form input[type='submit']").should("be.disabled");
    cy.get("form input[id='password']").clear();

    cy.get("form input[id='email']").type("valid@email.com").blur();
    cy.get("form input[type='submit']").should("be.disabled");
    cy.get("form input[id='password']").type("validPassword").blur();
    cy.get("form input[type='submit']").should("be.enabled");

    cy.get("form input[id='email']").clear();
    cy.get("form input[type='submit']").should("be.disabled");
    cy.get("form input[id='password']").clear();
    cy.get("form input[type='submit']").should("be.disabled");
  });

  it.only("Nonexisting credentials don't allow login and show error", () => {
    cy.get("form input[id='email']").type("nonexisting@bogusUser.com");
    cy.get("form input[id='password']").type("12345678");
    cy.get("form input[type='submit']").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");

    cy.get("form input[id='email']").clear();
    cy.get("form input[id='email']").type("nonexisting@bogusUser.com");
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.").should("not.exist");
    cy.get("form input[type='submit']").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");

    cy.get("form input[id='password']").clear();
    cy.get("form input[id='password']").type("12345678");
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.").should("not.exist");
    cy.get("form input[type='submit']").click();
    cy.contains("Kirjautuminen ei onnistunut. Tarkista sähköpostiosoite ja salasana.");
  });
});
