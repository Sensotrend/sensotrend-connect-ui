/// <reference types="cypress" />

describe("Upload page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/upload");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Lataa tietoja").should("be.visible");

    cy.get("#upload").should("be.visible");

    cy.get("footer").should("be.visible");
    cy.get("footer a[href='/connect/']").should("be.visible");
    cy.get("footer a[href='/']").should("be.visible");
    cy.get("footer a[href='/connect/eula']").should("be.visible");
    cy.get("footer a[href='/connect/privacy']").should("be.visible");
    cy.get("footer a[href='/connect/instructions']").should("be.visible");
  });

  it("Links work as expected", () => {
    cy.get("main a[href='/connect/instructions/uploaders']").click();
    cy.url().should("contain", "/instructions/uploaders");
    cy.get("main").contains("Turvallisuustietoja").should("be.visible");
    cy.go("back");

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

  it("The button is disabled/enabled correctly", () => {
    cy.contains("Eteenpäin!").should("be.disabled");

    cy.get("#uploaded").click();
    cy.get("#uploaded").should("be.checked");
    cy.contains("Eteenpäin!").should("be.enabled");

    cy.get("#uploaded").click();
    cy.get("#uploaded").should("not.be.checked");
    cy.contains("Eteenpäin!").should("be.disabled");
  });
  
  it("The button works as expected", () => {
    cy.get("#uploaded").click();
    cy.contains("Eteenpäin!").click();
    cy.url().should("contain", "/view");
    cy.go("back");
  });
});
