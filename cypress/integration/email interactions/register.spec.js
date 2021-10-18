/// <reference types="cypress" />
const { recurse } = require("cypress-recurse");

describe("Email confirmation and password reset", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  let userEmail;
  const userName = "TEST USER";
  const password = "test1234";

  before(() => {
    // Get and check the test email only once before the tests
    cy.task("getUserEmail").then((email) => {
      expect(email).to.be.a("string");
      userEmail = email;
    });
  });

  it("Email confirmation works", () => {
    cy.visit("/signin/signup");
    cy.get("#name").type(userName);
    cy.get("#email").type(userEmail);
    cy.get("#password").type(password);
    cy.contains("OK").click();

    cy.url().should("contain", "/verify");
    cy.contains("Tarkista sähköpostisi");
    cy.contains(userEmail);
    cy.get("#code").should("be.visible").and("be.empty");
    cy.contains("OK").should("be.visible").and("be.disabled");

    //Retry fetching the email message from Ethereal server until succesfull
    recurse(
      () => cy.task("getLastEmail"), // Cypress commands to retry
      Cypress._.isObject, // keep retrying until the task returns an object
      {
        timeout: 30000, // retry up to 30 seconds
        delay: 2000, // 2 second delay between attempts
      }
    )
      .then((lastEmail) => {
        cy.task("getConfirmationCode", lastEmail.text);
      })
      .then((confirmationCode) => {
        cy.get("#code").type(confirmationCode).blur();
      });

    cy.contains("OK").should("be.visible").and("be.enabled");
    cy.contains("OK").click();

    cy.url().should("contain", "/verified");
    cy.contains("Vahvistettu");
  });
});
