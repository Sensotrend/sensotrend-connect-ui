/// <reference types="cypress" />

describe("Instructions Sensotrend Uploader", { baseUrl: "https://www.sensotrend.fi" }, () => {
  beforeEach(() => {
    cy.visit("/connect/instructions/sensotrend-uploader");
  });

  it("All elements are rendered", () => {
    cy.get("header").contains("Käyttöönotto-ohjeet");

    cy.get("#instructions");
    cy.get("#DeviceOptions");
    cy.get("#UploasderInstallPhase");
    cy.get("#UploaderUnzip");
    cy.get("#UploaderInstall");
    cy.get("#UploadeCheckbox");
    cy.get("#TransferDataView");
    cy.get("#UploaderStartUp");
    cy.get("#UploaderLogin");
    cy.get("#UploaderChooseDevices");
    cy.get("#SmileyBeginTransfer");
    cy.get("#DeviceTransferGuidesLinks");
    cy.get("#TransferDoneCheckbox");
    cy.get("#SmileyReadyToViewData");
    cy.get("#SmileyBeginTransfer");

    cy.contains("← Edellinen");
    cy.contains("Seuraava →");

    cy.get("footer");
    cy.get("footer a[href='/connect/']");
    cy.get("footer a[href='/']");
    cy.get("footer a[href='/connect/eula']");
    cy.get("footer a[href='/connect/privacy']");
    cy.get("footer a[href='/connect/instructions']");
  });

  it("All images are loaded", () => {
    cy.get("#DeviceOptions img[alt='Sovelluksen asennus']");
    cy.get("#UploaderDownload img[alt='Sovelluksen asennus']");
    cy.get("#UploasderInstallPhase img[alt='Asenna sovellus']");
    cy.get("img[alt='Sovelluksen lataus'");
    cy.get("#UploaderInstall img[alt='Asenna sovellus']");
    cy.get("img[alt='Sovellus asennettu']");
    cy.get("#TransferDataView img[alt='Asenna sovellus']");
    cy.get("#UploaderStartUp img[alt='Sensotrend Uploader -ohjelma']");
    cy.get("#UploaderLogin img[alt='Sensotrend Uploader -ohjelma']");
    cy.get("#UploaderChooseDevices img[alt='Valitse käyttämäsi laitteet vaihtoehdoista']");
    cy.get("#TransferDoneCheckbox img[alt='Asenna sovellus']");
  });

  it("Links work as expected", () => {
    cy.get("a[href='/connect/instructions/uploader-abbottLibre']").click();
    cy.url().should("contain", "/uploader-abbottLibre");
    cy.contains("Abbott Freestyle Libre");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-abbottLite']").click();
    cy.url().should("contain", "/uploader-abbottLite");
    cy.contains("Abbott Freestyle Lite");
    cy.contains("Freedom Lite");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-abbottNeo']").click();
    cy.url().should("contain", "/uploader-abbottNeo");
    cy.contains("Abbott Freestyle Precision");
    cy.contains("Optium Neo");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-abbottXtra']").click();
    cy.url().should("contain", "/uploader-abbottXtra");
    cy.contains("Abbott Precision Xtra");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-animas']").click();
    cy.url().should("contain", "/uploader-animas");
    cy.contains("Animas");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-ascensiaContourNextMeter']").click();
    cy.url().should("contain", "/uploader-ascensiaContourNextMeter");
    cy.contains("Ascensia (Bayer) Contour Next");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-ascensiaContour']").click();
    cy.url().should("contain", "/uploader-ascensiaContour");
    cy.contains("Ascensia (Bayer) Contour Next EZ");
    cy.contains("Contour Link");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-caresens']").click();
    cy.url().should("contain", "/uploader-caresens");
    cy.contains("CareSens N Premier");
    cy.contains("CareSens N Premier Dual");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-caresensBt']").click();
    cy.url().should("contain", "/uploader-caresensBt");
    cy.contains("CareSens N Premier");
    cy.contains("CareSens N Premier Dual");
    cy.contains("Bluetoothia käyttäen");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-dexcom']").click();
    cy.url().should("contain", "/uploader-dexcom");
    cy.contains("Dexcom");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-insuletOmnipod']").click();
    cy.url().should("contain", "/uploader-insuletOmnipod");
    cy.contains("Insulet OmniPod");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-insuletOmnipodDASH']").click();
    cy.url().should("contain", "/uploader-insuletOmnipodDASH");
    cy.contains("Insulet OmniPod DASH");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-medtronic']").click();
    cy.url().should("contain", "/uploader-medtronic");
    cy.contains("523");
    cy.contains("554");
    cy.contains("530G");
    cy.contains("723");
    cy.contains("754");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-medtronic6xG']").click();
    cy.url().should("contain", "/uploader-medtronic6xG");
    cy.contains("630G");
    cy.contains("640G");
    cy.contains("670G");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-oneTouchVerio']").click();
    cy.url().should("contain", "/uploader-oneTouchVerio");
    cy.contains("OneTouch Verio");
    cy.contains("Verio Flex");
    cy.contains("Verio Reflect");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-oneTouchVerioIQ']").click();
    cy.url().should("contain", "/uploader-oneTouchVerioIQ");
    cy.contains("OneTouch Verio IQ");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-oneTouchUltraMini']").click();
    cy.url().should("contain", "/uploader-oneTouchUltraMini");
    cy.contains("OneTouch Ultra Mini");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-oneTouchUltra2']").click();
    cy.url().should("contain", "/uploader-oneTouchUltra2");
    cy.contains("OneTouch Ultra 2");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-roche']").click();
    cy.url().should("contain", "/uploader-roche");
    cy.contains("Roche Accu-Chek Guide");
    cy.contains("Guide Me");
    cy.contains("Aviva Connect");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-tandem']").click();
    cy.url().should("contain", "/uploader-tandem");
    cy.contains("Tandem");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-trivia']").click();
    cy.url().should("contain", "/uploader-trivia");
    cy.contains("Trividia Health True Metrix");
    cy.contains("True Metrix Air");
    cy.go("back");

    cy.get("a[href='/connect/instructions/uploader-triviaGo']").click();
    cy.url().should("contain", "/uploader-triviaGo");
    cy.contains("Trividia Health True Metrix Go");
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

  it("Buttons work as expected", () => {
    cy.contains("Seuraava →").click();
    cy.url().should("contain", "/instructions/sensotrend-dashboard-intro");
    cy.go("back");

    cy.contains("← Edellinen").click();
    cy.url().should("contain", "/instructions/sensotrend-connect");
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
