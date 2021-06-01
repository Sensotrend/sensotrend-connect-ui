/// <reference types="cypress" />

describe("Instructions landing", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Ohjeet");

    cy.get("#instructions");
    cy.get("#intendeduse");
    cy.get("#contraindications");
    cy.get("#connect");
    cy.get("#upload");
    cy.get("#dashboard");
    cy.get("#label");
    cy.get("main a[href='mailto:tuki@sensotrend.com");
    cy.get("main a[href='/connect/instructions/sensotrend-connect']");
    cy.get("main a[href='/connect/instructions/uploaders']");
    cy.get("main a[href='/dashboard']");
    cy.get("main a[href='/connect/instructions/dashboard']");
    cy.get("main a").contains("vaatimustenmukaisuusvakuutus");

    cy.get("footer");
    cy.get("footer a[href='/connect/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("All images are loaded", () => {
    cy.get("img[alt='CE']");
    cy.get("img[alt='Valmistaja']");
  });

  // TODO: how about mailto-links?
  it("Links work as expected", () => {
    cy.get("main a[href='/connect/instructions/sensotrend-connect']").click();
    cy.url().should("contain", "/instructions/sensotrend-connect");
    cy.contains("Käyttöönotto-ohjeet");
    cy.go("back");

    cy.get("main a[href='/connect/instructions/uploaders']").click();
    cy.url().should("contain", "/instructions/uploaders");
    cy.contains("Sensotrend Uploader");
    cy.go("back");

    cy.get("main a[href='/dashboard']").click();
    cy.url().should("contain", "/dashboard");
    cy.contains("Sensotrend Dashboard");
    cy.go("back");

    cy.get("main a[href='/connect/instructions/dashboard']").click();
    cy.url().should("contain", "/instructions/dashboard");
    cy.contains("Käyttöohjeet");
    cy.go("back");

    cy.get("main a")
      .contains("vaatimustenmukaisuusvakuutus")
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
});
