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

const validEmail = "valid.email@email.com";

describe("Log in page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/reset");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Aseta uusi salasana");

    cy.get("main");
    cy.get("#email");
    cy.contains("OK");

    cy.get("footer");
    cy.get("footer a[href='/signin/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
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

  it("Submit button is disabled/enabled correctly", () => {
    cy.contains("OK").should("be.disabled");

    cy.get("#email").type("invalidEmail").blur();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");

    cy.get("#email").type("valid@email.com").blur();
    cy.contains("OK").should("be.enabled");

    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
  });

  it("Input fields contain popup guidance texts", () => {
    cy.get("#email").should("have.attr", "title");
  });

  it("Valid email sends correct request and redirects to verify-page", () => {
    cy.intercept("POST", /\/api\/reset\/password/, (req) => {
      expect(req.body).to.include(encodeURIComponent(validEmail));
    });

    cy.get("#email").type(validEmail);
    cy.contains("OK").click();

    cy.url().should("contain", "/verify");
    cy.contains(validEmail);
  });
});
