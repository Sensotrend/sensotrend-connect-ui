/// <reference types="cypress" />

describe("Instructions", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/sensotrend-connect");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("ohjeet").should("be.visible");

    cy.get("main#instructions").should("be.visible");
    cy.get("main a[href='/connect/static/media/Sensotrend_kayttoon-otto.04da47be.pdf']").should("be.visible");
    cy.get("main a[href='https://www.sensotrend.fi/connect']").should("be.visible");
    cy.contains("Seuraava →").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  // TODO: images need better selectors for this test to be of any use with localization
  it("All images are loaded", () => {
    cy.get("img[alt='Tervetuloa-sivu']").should("be.visible");
    cy.get("img[alt='Kirjautuminen Sensotrend Connect palveluun']").should("be.visible");
    cy.get("img[alt='Kirjaudu sisään'").should("be.visible");
    cy.get("img[alt='Rekisteröidy Sensotrend Connect palveluun']").should("be.visible");
    cy.get("img[alt='Tarkista sähköposti']").should("be.visible");
    cy.get("img[alt='Valmista tuli']").should("be.visible");
    cy.get("img[alt='Siirry Omakantaan']").should("be.visible");
    cy.get("img[alt='Omakanta tunnistautuminen']").should("be.visible");
    cy.get("img[alt='Omakanta Sensotrend Connectin oikeuksien hyväksyminen']").should("be.visible");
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
