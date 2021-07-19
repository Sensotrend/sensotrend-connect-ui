/// <reference types="cypress" />

describe("Instructions Sensotrend Dashboard Intro", { baseUrl: "https://dev.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/sensotrend-dashboard-intro");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Käyttöönotto-ohjeet").should("be.visible");

    cy.get("#instructions").should("be.visible");
    cy.get("main a[href='https://www.sensotrend.fi/dashboard/helpIntro']").should("be.visible");

    cy.contains("← Edellinen").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("All images are loaded", () => {
    cy.get("img[alt='Tarkastele tietojasi']").should("be.visible");
    cy.get("img[alt='AGP näkymä']").should("be.visible");
    cy.get("img[alt='Tietojen jakaminen']").eq(0).should("be.visible");
    cy.get("img[alt='Tietojen jakaminen']").eq(1).should("be.visible");
  });

  it("Links work as expected", () => {
    cy.get("a[href='https://www.sensotrend.fi/dashboard/helpIntro']").click();
    cy.url().should("contain", "/dashboard");
    cy.contains("Sensotrend Dashboard");
  });

  it("Buttons work as expected", () => {
    cy.contains("← Edellinen").click();
    cy.url().should("contain", "/instructions/sensotrend-uploader");
  });
});
