import React, { Fragment } from 'react';
import { Link } from "react-router-dom";

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiGrinningFace from './images/emojiGrinningFace.png';
import emojiThinkingFace from './images/emojiThinkingFace.png';
import selectDevicesImage from './images/sensotrend_valitse_laitteet_fi.png';
import selectAppsImage from './images/sensotrend_lataussovellukset_fi.png';
import downloadImage from './images/sensotrend_uploader_lataus_fi.png';
import installImage from './images/sensotrend_uploader_asenna_fi.png';
import uploaderInstalledImage from './images/sensotrend_uploader_asenna2_fi.png';
import uploadDataImage from './images/sensotrend_lataa_tietojasi_fi.png';
import uploadData2Image from './images/sensotrend_lataa_tietojasi2_fi.png';
import tidepoolImage from './images/tidepool_install_en.png';
import uploaderImage from './images/sensotrend_uploader.png';
import uploaderForgottenPassImage from './images/sensotrend_uploader-forgotten-password.png';
import uploaderDevicesImage from './images/sensotrend_uploader_devices.png';
import uploaderDevicesScrollImage from './images/sensotrend_uploader-scroll.png';
import connectLocationImage from './images/sensotrend_uploader_sijainti.png';
import findAppImage from './images/uploader-search-win.png';
import './instructions.css';

export function Header() {
  return(
    <header>
      <h1>Käyttöönotto-ohjeet</h1>
      <h3>Tietojen siirtäminen Omatietovarantoon</h3>
    </header>
  )
}

export function UploaderDeviceOptions(props) {
  return(
    <section id="DeviceOptions">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Sinut ohjataan nyt automaattisesti Sensotrend Uploader -sovelluksen asennukseen.</h4>
            <p>Valitse käyttämäsi laitteet (1) ja paina sen jälkeen "OK" -painiketta (2). Laitteita voit etsiä "Etsi" -toiminnolla (3).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Miksi luettelo on noin hirveän pitkä?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> "Kyllä, luettelo on pitkä. Palvelumme tukevat lukuisia diabeetikoiden käyttämiä laitteita, joiden tietoja pystytään välittämään Omatietovarantoon useiden eri sovellusten avulla. Luettelo on pitkä, jotta juuri sinun käyttämäsi laite löytyisi luettelosta."
              </span>,
            "En löydä käyttämääni laitetta luettelosta" :
              <span className="answers">
                <img src={emojiThinkingFace} alt="" /> Oletko jo yrittänyt "Etsi" -toimintoa (3)? Jos sinulla on laite, jota ei löydy listalta, ota yhteyttä tuotetukeemme sähköpostilla<a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>. Olemme kiinnostuneita kuulemaan, miltä laitteilta tuki vielä puuttuu.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={selectDevicesImage} style={{maxWidth:"50%"}} alt="Sovelluksen asennus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderDownload(props) {
  /*
    // Check OS and choose css styles accordingly
  const windowsLinkStyle = (navigator.appVersion.indexOf("Win")!=-1) ? "download-link-highlight" : "download-link";
  const macLinkStyle = (navigator.appVersion.indexOf("Mac")!=-1) ? "download-link-highlight" : "download-link";

  const windowsDownload = <p className={windowsLinkStyle}>Windows: <a href="http://sensotrend.fi/download/Sensotrend%20Uploader%20Setup%202.33.0.exe"  target="_blank">Lataa</a></p>;
  const macDownload = <p className={macLinkStyle}>Mac: <a href="https://www.sensotrend.fi/download/Sensotrend%20Uploader-2.33.0-mac.zip"  target="_blank">Lataa</a></p>;
  
  // Determine which one to show first (based on chosen css className), combine two JSX parts into one
  const downloadLinks = (macLinkStyle === "download-link-highlight") ? [macDownload, windowsDownload] : [windowsDownload, macDownload];
  */
  return(
    <section id="UploaderDownload">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Seuraavan näytön yksityiskohdat riippuvat tekemistäsi laitevalinnoista.</h4>
            <p>Paina näytöllä näkyvää "Lataa Sensotrend Uploader!" -painiketta (1). Tämän jälkeen näyttöön avautuu "Sensotrend Uploader" -ikkuna, jossa on vihreällä latauspainike sinulle todennäköisimmin soveltuvaan sovellusversioon. Paina nyt latauspainiketta (2).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Mitä muut vaihtoehdot ovat? Mikä on Nightscout?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Nightscout on avoimen lähdekoodin kehittäjäyhteisö, joka tekee tuotteita diabeetikoiden elämän helpottamiseksi. Jos jo käytät Nightscout-sovelluksia, voit siirtää myös näiden sovellusten keräämiä tietoja Omatietovarantoon sovelluksillamme.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={selectAppsImage} style={{maxWidth:"100%"}} alt="Sovelluksen asennus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderInstallPhase(props) {
  return(
    <section id="UploasderInstallPhase">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Seuraavaksi sinua pyydetään asentamaan Sensotrend Uploader -sovellus.</h4>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Miksi tarvitsen Sensotrend Uploaderia? Mihin sitä voi käyttää?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Sensotrend Uploader on tietokonesovellus, jonka avulla pystyt siirtämään tietojasi käyttämistäsi laitteista Omatietovarantoon..
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={installImage} alt="Asenna sovellus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderUnzip(props) {
  return(
    <section id="UploaderUnzip">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
          <h4>Asennusohjelma latautuu tietokoneellesi.</h4> Asennus riippuu hieman käyttöjärjestelmästäsi. Tässä ohjeessa edetään Windows-käyttöjärjestelmän mukaan.
          <p>Käynnistä Sensotrend Uploaderin asennus näiden ohjeiden mukaisesti.</p>
          <p>Kun lataus on valmis, löytyy ladattu tiedosto yleensä selaimesi vasemmasta alakulmasta. Suorita se "Avaa" -toiminnolla (1).</p>
        </Fragment>
        }
        questionsAndAnswers = {
          {
            "Tarvitsenko Windows-tietokoneen?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Sensotrend Uploader toimii myös Mac- ja Linux-tietokoneilla. Näillä käyttöjärjestelmillä asennustiedoston purkaminen poikkeaa hieman tässä esitetyistä Windows-käyttöjärjestelmän kuvista, mutta toimii kuitenkin saman periaatteen mukaisesti.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={downloadImage} style={{maxWidth:"50%"}} alt="Sovelluksen lataus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderInstall(props) {
  return(
    <section id="UploaderInstall">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Asenna Sensotrend Uploader asennusohjelman ohjeiden mukaisesti.</h4>
            <p>Sovellus käyttää Tidepoolin ajureita, jotka asennetaan asennuksen yhteydessä. Tämän vuoksi asennuksen aikana näkyvät alla olevat ilmoitukset.</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Asennusohjelma pyytää lupaa tehdä muutoksia tietokoneeseeni." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Tämä on aivan normaalia, jos et ole kirjautuneena järjestelmänvalvojan tunnuksilla. Voit antaa luvan huoleti.
              </span>,
            "Minulla ei ole lupaa asentaa sovelluksia tietokoneelleni." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Pyydä mikrotukea tai muuta henkilöä, jolla on järjestelmänvalvojan oikeudet tietokoneellesi, asenatamaan ohjelman.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={tidepoolImage} style={{maxWidth:"100%"}} alt="Asenna sovellus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderCheckbox(props) {
  return(
    <section id="UploadeCheckbox">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Ikkunan loppu, jossa sinua pyydettiin asentamaan Sensotrend Uploader -sovellus, näyttää tältä.</h4> Laita rasti "Olen asentanut Sensotrend Uploader -sovelluksen" -ruutuun (1) ja jatka käyttöönottoa "Siirrä tietoja! -painikkeella (2).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "En löydä tätä valintaa." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Kohdassa 9 sinua pyydettiin asentamaan Sensotrend Uploader. Tämä näkymä on sen ikkunan alaosasta. Ikkunan pitäisi olla auki internet-selaimessasi, jos et ole sulkenut sitä kohdan 9 jälkeen.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderInstalledImage} alt="Sovellus asennettu" />
          </figure>
        }
      />
    </section>
  )
}

export function TransferDataView(props) {
  return(
    <section id="TransferDataView">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Seuraavaksi näet tällaisen ikkunan.</h4>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Mitä tietoja minun pitäisi ladata?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Tällä tarkoitetaan käyttämiesi laitteiden (insuliinipumppu, verensokerimittari, jne.) keräämiä tietoja, joita voit ladata juuri asentamallasi Sensotrend Uploaderilla Omatietovarantoon.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploadDataImage} alt="Asenna sovellus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderStartUp(props) {
  return(
    <section id="UploaderStartUp">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Käynnistä nyt hetki sitten asentamasi Sensotrend Uploader.</h4> Sovellus löytyy suorittamastasi asennuksesta riippuen esimerkiksi Työpöydältä (1) tai sovellusluettelosta (2). 
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "En löydä Sensotrend Uploader -sovellusta." :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="" /> Voit yrittää etsiä sovellusta esimerkiksi ruudun vasemmassa alakulmassa olevalla Etsi-toiminnolla (Windows).
                </span>
                <figure>
                  <img src={findAppImage} alt="Etsi sovellusta." />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img src={connectLocationImage} style={{maxWidth:"40%"}} alt="Sensotrend Uploader -ohjelma" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderLogin(props) {
  return(
    <section id="UploaderLogin">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Sovellus kysyy sinulta sähköpostiosoitetta ja salasanaa (1).</h4> Syötä tähän <b>sama sähköpostiosoite ja salasana, jotka annoit aiemmin</b> ja paina sen jälkeen “Kirjaudu”-painiketta (2).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "En muista salasanaani Sensotrend-palveluihin." :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="" /> Ei hätää. Sovelluksen kirjautumisikkunassa on linkki (1), jonka avulla voit asettaa uuden salasanan.
                </span>
                <figure>
                  <img src={uploaderForgottenPassImage} alt="Sensotrend Uploader unohtunut salasana." />
                </figure>
              </Fragment>,
              "En pysty kirjautumaan, vaikka annan sähköpostiosoitteeni ja salasanani." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Käyttäjätunnuksenasi toimii se sähköpostiosoite, jolla olet rekisteröitynyt Sensotrend-palveluiden käyttäjäksi. Salasana on itse valitsemasi salasana, jonka olet antanut palveluiden käyttäjäksi rekisteröityäksesi. Yritä antaa tämä käyttäjätunnus ja salasanan. Jos et muista salasanaasi, voit palauttaa sen edellisen kohdan ohjeiden mukaisesti.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderImage} alt="Sensotrend Uploader -ohjelma" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderChooseDevices(props) {
  return(
    <section id="UploaderChooseDevices">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Ensimmäisellä käyttökerralla sovellus pyytää sinua valitsemaan käyttämäsi laitteet.</h4> Valitse luettelosta (1) käytössäsi olevat laitteet ja paina sen jälkeen “Valmis”-painiketta (2).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Käyttämääni laitetta ei löydy luettelosta." :
            <Fragment>
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Kaikki tuetut laitteet eivät mahdu näytölle kerralla. Saat näkyviin lisää laitteita vierittämällä ikkunan oikeassa laidassa olevaa palkkia (1).
              </span>
              <figure>
                <img src={uploaderDevicesScrollImage} alt="Valitse käyttämäsi laitteet vaihtoehdoista" />
              </figure>
            </Fragment>,
              "Minulla on käytössäni sekä insuliinipumppu että glukoosisensori. Kuinka toimin?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Voit valita luettelosta niin monta laitetta kuin haluat. Tällöin ne tulevan näkyviin Sensotrend Uploaderiin allekkain niin, että jokaisella laitteella on oma “Lähetä”-painike. 
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderDevicesImage} alt="Valitse käyttämäsi laitteet vaihtoehdoista" />
          </figure>
        }
      />
    </section>
  )
}

export function SmileyBeginTransfer() {
  return(
    <section id="SmileyBeginTransfer">
      <p class="smiley-helper">
        <span class="smiley-helper-face"><img src={emojiSmilingFace} alt="" /></span>
        Olet nyt valmis purkamaan laitteidesi tallentamat tiedot Omatietovarantoon!
      </p>
    </section>
  )
}

export function DeviceTransferGuidesLinks(props) {
  const { isPrinting } = props;
  return(
    <section id="DeviceTransferGuidesLinks">
      <InstructionBlock
          {...props} 
          instructionText = {
              <h4>Laitekohtaiset ohjeet laitteen tietojen purkamiseen Omatietovarantoon</h4>
          }
          questionsAndAnswers = {
            {
              "Käyttämälleni laitteelle ei löydy ohjetta" :
                <span className="answers">
                  <img src={emojiSmilingFace} alt="" /> Vaikka tuettuja laitteita on paljon, tietojen purkaminen Omatietovarantoon ei vielä onnistu aivan kaikilta laitteilta. Otathan yhteyttä tuotetukeemme sähköpostilla <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>, jos sinulla on laite, joka puuttuu tältä listalta. Olemme erittäin kiinnostuneita kuulemaan, miltä laitteilta meiltä vielä puuttuu tuki!
                </span>
            }
          }
          restContent = {
            <ul>
              <li>
                <Link to="/instructions/uploader-abbottLibre">Abbott FreeStyle Libre {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-abbottLibre" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-abbottLite">Abbott FreeStyle Lite tai Freedom Lite {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-abbottLite" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-abbottNeo">Abbott FreeStyle Precision/Optium Neo {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-abbottNeo" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-abbottXtra">Abbott Precision Xtra {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-abbottXtra" : null}</Link>
              </li>          
              <li>
                <Link to="/instructions/uploader-animas">Animas {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-animas" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-ascensiaContourNextMeter">Ascensia (Bayer) Contour Next {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-ascensiaContourNextMeter" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-ascensiaContour">Ascensia (Bayer) Contour Next EZ, Contour tai Contour Link {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-ascensiaContour" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-caresens">CareSens N Premier tai Dual {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-caresens" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-caresensBt">CareSens N Premier tai Dual (Bletoothia käyttäen) {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-caresensBt" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-dexcom">Dexcom {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-dexcom" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-insuletOmnipod">Insulet OmniPod {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-insuletOmnipod" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-insuletOmnipodDASH">Insulet OmniPod DASH {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-insuletOmnipodDASH" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-medtronic">Medtronic 523, 723, Veo tai 530G (Contour Next Link -mittaria käyttäen) {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-medtronic" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-medtronic6xG">Medtronic 630G, 640G, 670G (Contour Next Link 2.4 -mittaria käyttäen) {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-medtronic6xG" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-oneTouchVerio">OneTouch Verio, Verio Flex ja Verio Reflect {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-oneTouchVerio" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-oneTouchVerioIQ">OneTouch VerioIQ {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-oneTouchVerioIQ" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-oneTouchUltraMini">OneTouch UltraMini {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-oneTouchUltraMini" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-oneTouchUltra2">OneTouch Ultra 2 {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-oneTouchUltra2" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-roche">Roche Accu-Chek Aviva Connect, Guide tai Guide Me {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-roche" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-tandem">Tandem {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-tandem" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-trivia">Trividia Health True Metrix ja True Metrix Air {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-trivia" : null}</Link>
              </li>
              <li>
                <Link to="/instructions/uploader-triviaGo">Trividia Health True Metrix Go {isPrinting ? "https://www.sensotrend.fi/connect/instructions/uploader-triviaGo" : null}</Link>
              </li>
            </ul>
          }
        />
      </section>
  )
}

export function TransferDoneCheckbox(props) {
  return(
    <section id="TransferDoneCheckbox">
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Nyt olet siirtänyt laitteidesi tiedot Omatietovarantoon.</h4>
            <p>Laita seuraavaksi rasti "Olen siirtänyt tietoja Omatietovarantoon" -ruutuun (1) ja jatka "Eteenpäin!" -painikkeella (2).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "En löydä tätä valintaa." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Kohdassa 13 sinua pyydettiin asentamaan lataamaan tietojasi. Ikkunan pitäisi olla auki internet-selaimessasi, jos et ole sulkenut sitä kohdan 13 jälkeen.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploadData2Image} alt="Asenna sovellus" />
          </figure>
        }
      />
    </section>
  )
}

export function SmileyReadyToViewData() {
  return(
    <section id="SmileyReadyToViewData">
      <p class="smiley-helper">
        <span class="smiley-helper-face"><img src={emojiGrinningFace} alt="" /></span>
        Tietosi ovat nyt Omatietovarannossa ja voit alkaa tarkastelemaan niitä. 
      </p>
    </section>
  )
}

export function Content(props) {
  return (
    <Fragment>
      <UploaderDeviceOptions {...props} />
      <UploaderDownload {...props} />
      <UploaderInstallPhase {...props} />
      <UploaderUnzip {...props} />
      <UploaderInstall {...props} />
      <UploaderCheckbox {...props} />
      <TransferDataView {...props} />
      <UploaderStartUp {...props} />
      <UploaderLogin {...props} />
      <UploaderChooseDevices {...props} />
      <SmileyBeginTransfer {...props} />
      <DeviceTransferGuidesLinks {...props} />
      <TransferDoneCheckbox {...props} />
      <SmileyReadyToViewData {...props} />
    </Fragment>
  )
}

function InstructionsUploader() {

  return (
    <Fragment>
      <Header />
      <main id="instructions" style={{"--startCounterPrevValue": 5}}>
        <Content />
        <CallToAction action="/instructions/sensotrend-connect">&larr; Edellinen</CallToAction>
        <CallToAction action="/instructions/sensotrend-dashboard-intro" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsUploader;
