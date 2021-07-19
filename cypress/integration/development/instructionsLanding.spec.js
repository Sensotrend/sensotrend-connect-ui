/// <reference types="cypress" />

describe("Instructions landing", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Ohjeet").should("be.visible");

    cy.get("#instructions").should("be.visible");
    cy.get("#intendeduse").should("be.visible");
    cy.get("#contraindications").should("be.visible");
    cy.get("#connect").should("be.visible");
    cy.get("#upload").should("be.visible");
    cy.get("#dashboard").should("be.visible");
    cy.get("#label").should("be.visible");
    cy.get("main a[href='mailto:tuki@sensotrend.com").should("be.visible");
    cy.get("main a[href='/connect/instructions/sensotrend-connect']").should("be.visible");
    cy.get("main a[href='/connect/instructions/uploaders']").should("be.visible");
    cy.get("main a[href='/dashboard']").should("be.visible");
    cy.get("main a[href='https://www.sensotrend.fi/dashboard/helpIntro']").should("be.visible");
    cy.get("main a").contains("vaatimustenmukaisuusvakuutus").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("All images are loaded", () => {
    cy.get("img[alt='CE']").should("be.visible");
    cy.get("img[alt='Valmistaja']").should("be.visible");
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

    cy.get("main a[href='https://www.sensotrend.fi/dashboard/helpIntro']").click();
    cy.url().should("contain", "/dashboard/helpIntro");
    cy.contains("Sensotrend Dashboard");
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
