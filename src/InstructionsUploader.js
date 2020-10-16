import React, { Fragment, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import tidepoolImage from './images/tidepool_install_en.png';
import uploaderImage from './images/sensotrend_uploader.png';
import uploaderForgottenPassImage from './images/sensotrend_uploader-forgotten-password.png';
import uploaderDevicesImage from './images/sensotrend_uploader_devices.png';
import uploaderDevicesScrollImage from './images/sensotrend_uploader-scroll.png';
import './instructions.css';

function InstructionsUploader() {
  // Check OS and choose css styles accordingly
  const windowsLinkStyle = (navigator.appVersion.indexOf("Win")!=-1) ? "download-link-highlight" : "download-link";
  const macLinkStyle = (navigator.appVersion.indexOf("Mac")!=-1) ? "download-link-highlight" : "download-link";

  const windowsDownload = <p className={windowsLinkStyle}>Windows: <a href="http://sensotrend.fi/download/Sensotrend%20Uploader%20Setup%202.33.0.exe"  target="_blank">Lataa</a></p>;
  const macDownload = <p className={macLinkStyle}>Mac: <a href="https://www.sensotrend.fi/download/Sensotrend%20Uploader-2.33.0-mac.zip"  target="_blank">Lataa</a></p>;
  
  // Determine which one to show first (based on chosen css className), combine two JSX parts into one
  const downloadLinks = (macLinkStyle === "download-link-highlight") ? [macDownload, windowsDownload] : [windowsDownload, macDownload];

  // Quick fix for scrolltotop
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Uploader käyttöönotto</h3>
      </header>
      <main id="instructions" className="pg2">
        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Seuraavaksi asennamme sinulle Sensotrend Uploader -sovelluksen, joka löytyy alla olevista linkeistä</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Mitä laitteisto- ja ohjelmistovaatimuksia sovelluksella on?" :
                  <span>
                    😊 Käytössäsi tulee olle nykyaikainen Windows tai Mac tietokone.
                  </span>
              }
            }
          />
          {downloadLinks}
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Asenna sovellus asennusohjelman ohjeiden mukaan.</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Miksi sovelluksen asennuksen yhteydessä tulee näkyviin englanninkielisiä ikkunoita?" :
                  <span>
                    😊 Sovelluksemme käyttää Tidepoolin USB-ajureita, jotka asennetaan tässä yhteydessä.
                  </span>
              }
            }
          />
          <figure>
            <img src={tidepoolImage} alt="Sovelluksen asennus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Käynnistä nyt asentamasi Sensotrend Uploader.</h4> Sovellus kysyy sinulta sähköpostiosoitetta ja salasanaa (1). Syötä tähän <b>sama sähköpostiosoite ja salasana, jotka annoit aiemmin</b> ja paina sen jälkeen “Kirjaudu”-painiketta (2).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "En muista salasanaani Sensotrend-palveluihin." :
                  <Fragment>
                    <span>
                      😊 Ei hätää. Sovelluksen kirjautumisikkunassa on linkki (1), jonka avulla voit asettaa uuden salasanan.
                    </span>
                    <figure>
                      <img src={uploaderForgottenPassImage} alt="Sensotrend Uploader unohtunut salasana." />
                    </figure>
                  </Fragment>,
                  "En pysty kirjautumaan, vaikka annan sähköpostiosoitteeni ja salasanani." :
                  <span>
                    😊 Käyttäjätunnuksenasi toimii se sähköpostiosoite, jolla olet rekisteröitynyt Sensotrend-palveluiden käyttäjäksi. Salasana on itse valitsemasi salasana, jonka olet antanut palveluiden käyttäjäksi rekisteröityäksesi. Yritä antaa tämä käyttäjätunnus ja salasanan. Jos et muista salasanaasi, voit palauttaa sen edellisen kohdan ohjeiden mukaisesti.
                  </span>
              }
            }
          />
          
          <figure>
            <img src={uploaderImage} alt="Sensotrend Uploader -ohjelma" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Ensimmäisellä käyttökerralla sovellus pyytää sinua valitsemaan käyttämäsi laitteet.</h4> Valitse luettelosta (1) käytössäsi olevat laitteet ja paina sen jälkeen “Valmis”-painiketta (2).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Käyttämääni laitetta ei löydy luettelosta." :
                <Fragment>
                  <span>
                    😊 Kaikki tuetut laitteet eivät mahdu näytölle kerralla. Saat näkyviin lisää laitteita vierittämällä ikkunan oikeassa laidassa olevaa palkkia (1).
                  </span>
                  <figure>
                    <img src={uploaderDevicesScrollImage} alt="Valitse käyttämäsi laitteet vaihtoehdoista" />
                  </figure>
                </Fragment>,
                  "Minulla on käytössäni sekä insuliinipumppu että glukoosisensori. Kuinka toimin?" :
                  <span>
                    😊 Voit valita luettelosta niin monta laitetta kuin haluat. Tällöin ne tulevan näkyviin Sensotrend Uploaderiin allekkain niin, että jokaisella laitteella on oma “Lähetä”-painike. 
                  </span>
              }
            }
          />
          <figure>
            <img src={uploaderDevicesImage} alt="Valitse käyttämäsi laitteet vaihtoehdoista" />
          </figure>
        </section>

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">😊</span>
            Olet nyt valmis purkamaan laitteidesi tallentamat tiedot Omatietovarantoon!
          </p>
        </section>

        <section>
        <InstructionBlock
            instructionText = {
                <h4>Laitekohtaiset ohjeet laitteen tietojen purkamiseen Omatietovarantoon</h4>
            }
            questionsAndAnswers = {
              {
                "Käyttämälleni laitteelle ei löydy ohjetta" :
                  <span>
                    😊 Vaikka tuettuja laitteita on paljon, tietojen purkaminen Omatietovarantoon ei vielä onnistu aivan kaikilta laitteilta. Otathan yhteyttä <a href="mailto:support@sensotrend.com" target="_blank">tuotetukeemme</a>, jos sinulla on laite, joka puuttuu tältä listalta. Olemme erittäin kiinnostuneita kuulemaan, miltä laitteilta meiltä vielä puuttuu tuki!
                  </span>
              }
            }
          />
          <ul>
            <li>
              <Link to="/ohjeet/uploader-abbottLibre">Abbott FreeStyle Libre</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-abbottLite">Abbott FreeStyle Lite & Freedom Lite</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-abbottNeo">Abbott FreeStyle Precision/Optium Neo</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-abbottXtra">Abbott Precision Xtra</Link>
            </li>          
            <li>
              <Link to="/ohjeet/uploader-animas">Animas</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-ascensiaContourNextMeter">Ascensia (Bayer) Contour Next</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-ascensiaContour">Ascensia (Bayer) Contour Next EZ, Contour tai Contour Link</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-caresens">CareSens N Premier & Dual</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-caresensBt">CareSens N Premier & Dual (Bletoothia käyttäen)</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-dexcom">Dexcom</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-insuletOmnipod">Insulet OmniPod</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-insuletOmnipodDASH">Insulet OmniPod DASH</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-medtronic">Medtronic 523, 723, Veo tai 530G (using Contour Next Link)</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-medtronic6xG">Medtronic 630G, 640G, 670G (Contour Next Link 2.4 -mittaria käyttäen)</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-oneTouchVerio">OneTouch Verio, Verio Flex ja Verio Reflect</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-oneTouchVerioIQ">OneTouch VerioIQ</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-oneTouchUltraMini">OneTouch UltraMini</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-oneTouchUltra2">OneTouch Ultra 2</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-roche">Roche Accu-Chek Aviva Connect, Guide & Guide Me</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-tandem">Tandem</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-trivia">Trividia Health True Metrix ja True Metrix Air</Link>
            </li>
            <li>
              <Link to="/ohjeet/uploader-triviaGo">Trividia Health True Metrix Go</Link>
            </li>
          </ul>
        </section>



        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">😀</span>
            Lopuksi tarvitset vielä sovelluksen, jolla voit tarkastella tietojasi. 
          </p>
        </section>

        <CallToAction action="/ohjeet/sensotrend-connect">&larr; Takaisin</CallToAction>
        <CallToAction action="/ohjeet/sensotrend-dashboard-intro" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsUploader;
