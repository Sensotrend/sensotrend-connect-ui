/// <reference types="cypress" />

describe("Instructions Sensotrend Connect", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/sensotrend-connect");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("ohjeet");

    cy.get("main#instructions");
    cy.get("main a[href='/connect/static/media/Sensotrend_kayttoon-otto.04da47be.pdf']");
    cy.get("main a[href='https://www.sensotrend.fi/connect']");
    cy.contains("Seuraava →");

    cy.get("footer");
    cy.get("footer a[href='/connect/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("All images are loaded", () => {
    cy.get("img[alt='Tervetuloa-sivu']");
    cy.get("img[alt='Kirjautuminen Sensotrend Connect palveluun']");
    cy.get("img[alt='Kirjaudu sisään'");
    cy.get("img[alt='Rekisteröidy Sensotrend Connect palveluun']");
    cy.get("img[alt='Tarkista sähköposti']");
    cy.get("img[alt='Valmista tuli']");
    cy.get("img[alt='Siirry Omakantaan']");
    cy.get("img[alt='Omakanta tunnistautuminen']");
    cy.get("img[alt='Omakanta Sensotrend Connectin oikeuksien hyväksyminen']");
  });

  it("Links work as expected", () => {
    cy.get("main a[href='/connect/static/media/Sensotrend_kayttoon-otto.04da47be.pdf']")
      .should("have.attr", "target", "_blank")
      .should("have.attr", "rel", "noopener noreferrer")
      .then((link) => {
        cy.request(link.prop("href")).its("status").should("eq", 200);
      });

    cy.get("main a[href='https://www.sensotrend.fi/connect']")
      .should("have.attr", "target", "_blank")
      .should("have.attr", "rel", "noopener noreferrer")
      .then((link) => {
        cy.request(link.prop("href")).its("status").should("eq", 200);
      });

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

  it("Buttons work as expected", () => {
    cy.contains("Seuraava →").click();
    cy.url().should("contain", "/instructions/sensotrend-uploader");
    cy.go("back");
  });

  // FIXME: this test is really flaky. Implement better selectors.
  it("Question helpers work as expected", () => {
    const numberOfHelpers = 5;

    for (let i = 0; i < numberOfHelpers; i++) {
      cy.get(".question-helper").eq(i).click();
      cy.get(".question-helper-details");
      cy.get(".question-helper").eq(i).click();
      cy.get(".question-helper-details").should("not.exist");
    }
  });
});
