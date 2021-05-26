/// <reference types="cypress" />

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

const validName = "Valid User";
const validEmail = "valid.user@users.com";
const validPassword = "12345678";

describe("Sign up page", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/signin/signup");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Luo itsellesi käyttäjätunnus");
    cy.get("main");
    cy.get("footer");

    cy.get("#name");
    cy.get("#email");
    cy.get("#password");
    cy.get(".input-decoration");
    cy.get("#marketing");
    cy.contains("OK");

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

  it("Name validation works and shows errors correctly", () => {
    cy.contains("Nimessä täytyy olla ainakin yksi merkki").should("not.exist");

    cy.get("#name").focus().blur();
    cy.contains("Nimessä täytyy olla ainakin yksi merkki");

    cy.get("#name").type("X");
    cy.contains("Nimessä täytyy olla ainakin yksi merkki").should("not.exist");

    cy.get("#name").clear().blur();
    cy.contains("Nimessä täytyy olla ainakin yksi merkki");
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
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä").should("not.exist");

    cy.get("#password").focus().blur();
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä");

    cy.get("#password").type("1234");
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä");

    cy.get("#password").clear();
    cy.get("#password").type("12345678");
    cy.contains("Salasanassa on oltava vähintään 8 merkkiä").should("not.exist");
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

    cy.get("#name").focus().blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#email").type("invalidEmail").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("1234").blur();
    cy.contains("OK").should("be.disabled");

    cy.get("#name").clear();
    cy.get("#email").clear();
    cy.get("#password").clear();
    cy.contains("OK").should("be.disabled");

    cy.get("#name").type("Valid Name").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#email").type("valid@email.com").blur();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").type("validPassword").blur();
    cy.contains("OK").should("be.enabled");

    cy.get("#name").clear();
    cy.contains("OK").should("be.disabled");
    cy.get("#email").clear();
    cy.contains("OK").should("be.disabled");
    cy.get("#password").clear();
    cy.contains("OK").should("be.disabled");
  });

  it("Checkbox for marketing permit works correctly", () => {
    cy.get("#marketing").should("not.be.checked");

    cy.get("#marketing").click();
    cy.get("#marketing").should("be.checked");
    cy.get("#marketing").click();
    cy.get("#marketing").should("not.be.checked");

    cy.get("label[for='marketing']").click();
    cy.get("#marketing").should("be.checked");
    cy.get("label[for='marketing']").click();
    cy.get("#marketing").should("not.be.checked");
  });

  it("Submitting valid data sends correct request (marketing: false)", () => {
    cy.intercept("POST", /\/api\/signup\/email/, (req) => {
      expect(req.body).to.include(encodeURIComponent(validName));
      expect(req.body).to.include(encodeURIComponent(validEmail));
      expect(req.body).to.include(validPassword);
      expect(req.body).to.not.include(true);
    });

    cy.get("#name").type(validName);
    cy.get("#email").type(validEmail);
    cy.get("#password").type(validPassword);
    cy.contains("OK").click();
  });

  it("Submitting valid data sends correct request (marketing: true)", () => {
    cy.intercept("POST", /\/api\/signup\/email/, (req) => {
      expect(req.body).to.include(encodeURIComponent(validName));
      expect(req.body).to.include(encodeURIComponent(validEmail));
      expect(req.body).to.include(validPassword);
      expect(req.body).to.include(true);
    });

    cy.get("#name").type(validName);
    cy.get("#email").type(validEmail);
    cy.get("#password").type(validPassword);
    cy.get("#marketing").check();
    cy.contains("OK").click();
  });

  // FIXME: this test is flaky since it assumes this specific email has been tried 5 times already
  it("Trying to use the same email 5 times before verifying it shows error (flaky!)", () => {
    cy.get("#name").type(validName);
    cy.get("#email").type(validEmail);
    cy.get("#password").type(validPassword);
    cy.contains("OK").click();

    cy.contains(
      "Olet jo lähettänyt viisi viestiä tähän osoitteeseen sähköpostisi vahvistamiseksi. Lähetä viesti osoitteeseen tuki@sensotrend.com, niin ratkaistaan asia yhdessä. OK?"
    );
  });

  it("Input fields contain popup guidance texts", () => {
    cy.get("#name").should("have.attr", "title");
    cy.get("#email").should("have.attr", "title");
    cy.get("#password").should("have.attr", "title");
    cy.get("#marketing").should("have.attr", "title");
  });
});
