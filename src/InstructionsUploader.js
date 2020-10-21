import React, { Fragment, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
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
        <h1>Käyttöönotto-ohjeet</h1>
        <h3>Tietojen siirtäminen Omatietovarantoon</h3>
      </header>
      <main id="instructions" className="pg2">

      <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Sinut ohjataan nyt automaattisesti Sensotrend Uploader -sovelluksen asennukseen.</h4>
                <p>Valitse käyttämäsi laitteet (1) ja paina sen jälkeen "OK" -painiketta (2). Laitteita voit etsiä "Etsi" -toiminnolla (3).</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Miksi luettelo on noin hirveän pitkä?" :                  
                    "😊 Kyllä, luettelo on pitkä. Palvelumme tukevat lukuisia diabeetikoiden käyttämiä laitteita, joiden tietoja pystytään välittämään Omatietovarantoon useiden eri sovellusten avulla. Luettelo on pitkä, jotta juuri sinun käyttämäsi laite löytyisi luettelosta.",
                "En löydä käyttämääni laitetta luettelosta" :
                  <span>
                    🤔 Oletko jo yrittänyt "Etsi" -toimintoa (3)? Jos sinulla on laite, jota ei löydy listalta, ota yhteyttä <a href="mailto:support@sensotrend.com" target="_blank">tuotetukeemme</a>. Olemme kiinnostuneita kuulemaan, miltä laitteilta tuki vielä puuttuu.
                  </span>
              }
            }
          />
          <figure>
            <img src={selectDevicesImage} alt="Sovelluksen asennus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Seuraavan näytön yksityiskohdat riippuvat tekemistäsi laitevalinnoista.</h4>
                <p>Paina näytöllä näkyvää "Lataa Sensotrend Uploader!" -painiketta (1). Tämän jälkeen näyttöön avautuu "Sensotrend Uploader" -ikkuna, jossa on vihreällä latauspainike sinulle todennäköisimmin soveltuvaan sovellusversioon. Paina nyt latauspainiketta (2).</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Mitä muut vaihtoehdot ovat? Mikä on Nightscout?" :
                  <span>
                    😊 Nightscout on avoimen lähdekoodin kehittäjäyhteisö, joka tekee tuotteita diabeetikoiden elämän helpottamiseksi. Jos jo käytät Nightscout-sovelluksia, voit siirtää myös näiden sovellusten keräämiä tietoja Omatietovarantoon sovelluksillamme.
                  </span>
              }
            }
          />
          <figure>
            <img src={selectAppsImage} alt="Sovelluksen asennus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Sinua pyydetään asentamaan Sensotrend Uploader -sovellus.</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Miksi tarvitsen Sensotrend Uploaderia? Mihin sitä voi käyttää?" :
                  <span>
                    😊 Sensotrend Uploader on tietokonesovellus, jonka avulla pystyt siirtämään tietojasi käyttämistäsi laitteista Omatietovarantoon..
                  </span>
              }
            }
          />
          <figure>
            <img src={installImage} alt="Asenna sovellus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Pakattu asennusohjelma latautuu tietokoneellesi.</h4> Asennus riippuu hieman käyttöjärjestelmästäsi. Tässä ohjeessa edetään Windows-käyttöjärjestelmän mukaan.
                <p>Käynnistä Sensotrend Uploaderin asennus näiden ohjeiden mukaisesti.</p>
                <p>1. Kun lataus on valmis, löytyy ladattu tiedosto yleensä selaimesi vasemmasta alakulmasta. Avaa se "Avaa tiedosto" -linkistä (1).</p>
                <p>2. Listaus tiedostoista aukeaa näyttöön. Suorita "Sensotrend Uploader.exe" (2) tuplaklikkaamalla sitä.</p>
                <p>3. Tiedostot on pakattu tiedonsiirron ajaksi. Pura tiedoston painamalla "Pura kaikki" -painiketta (3).</p>
                <p>4. Paina "Avaa" (4).</p>
                <p>5. Valitse halutessasi tiedostojen toinen sijainti (5) ja paina sitten "Pura" -painiketta (6).</p>
                <p>6. Suorita purettu "Sensotrend Uploader.exe" (7) tuplaklikkaamalla sitä.</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Tarvitsenko Windows-tietokoneen?" :
                  <span>
                    😊 Sensotrend Uploader toimii myös Mac- ja Linux-tietokoneilla. Näillä käyttöjärjestelmillä asennustiedoston purkaminen poikkeaa hieman tässä esitetyistä Windows-käyttöjärjestelmän kuvista, mutta toimii kuitenkin saman periaatteen mukaisesti.
                  </span>
              }
            }
          />
          <figure>
            <img src={downloadImage} alt="Sovelluksen lataus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Asenna Sensotrend Uploader asennusohjelman ohjeiden mukaisesti.</h4>
                <p>Sovellus käyttää Tidepoolin ajureita, jotka asennetaan asennuksen yhteydessä. Tämän vuoksi asennuksen aikana näkyy alla olevat ilmoitukset.</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Asennusohjelma pyytää lupaa tehdä muutoksia tietokoneeseeni." :
                  "😊 Tämä on aivan normaalia, jos et ole kirjautuneena järjestelmänvalvojan tunnuksilla. Voit antaa luvan huoleti.",
                "Minulla ei ole lupaa asentaa sovelluksia tietokoneelleni." :
                  <span>
                    😊 Pyydä mikrotukea tai muuta henkilöä, jolla on järjestelmänvalvojan oikeudet tietokoneellesi, asenatamaan ohjelman.
                  </span>
              }
            }
          />
          <figure>
            <img src={tidepoolImage} alt="Asenna sovellus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Ikkunan loppu, jossa sinua pyydettiin asentamaan Sensotrend Uploader -sovellus, näyttää tältä.</h4>
                <p>Laita rasti "Olen asentanut Sensotrend Uploader -sovelluksen" -ruutuun (1) ja jatka käyttöönottoa "Siirrä tietoja! -painikkeella (2).</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "En löydä tätä valintaa." :
                  <span>
                    😊 Kohdassa 9 sinua pyydettiin asentamaan Sensotrend Uploader. Tämä näkymä on sen ikkunan alaosasta. Ikkunan pitäisi olla auki internet-selaimessasi, jos et ole sulkenut sitä kohdan 9 jälkeen.
                  </span>
              }
            }
          />
          <figure>
            <img src={uploaderInstalledImage} alt="Sovellus asennettu" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Seuraavaksi näet tällaisen ikkunan.</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Mitä tietoja minun pitäisi ladata?" :
                  <span>
                    😊 Tällä tarkoitetaan käyttämiesi laitteiden (insuliinipumppu, verensokerimittari, jne.) keräämiä tietoja, joita voit ladata juuri asentamallasi Sensotrend Uploaderilla Omatietovarantoon.
                  </span>
              }
            }
          />
          <figure>
            <img src={uploadDataImage} alt="Asenna sovellus" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Käynnistä nyt hetki sitten asentamasi Sensotrend Uploader.</h4> Sovellus kysyy sinulta sähköpostiosoitetta ja salasanaa (1). Syötä tähän <b>sama sähköpostiosoite ja salasana, jotka annoit aiemmin</b> ja paina sen jälkeen “Kirjaudu”-painiketta (2).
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
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Nyt olet siirtänyt laitteidesi tiedot Omatietovarantoon.</h4>
                <p>Laita seuraavaksi rasti "Olen siirtänyt tietoja Omatietovarantoon" -ruutuun (1) ja jatka "Eteenpäin!" -painikkeella (2).</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "En löydä tätä valintaa." :
                  <span>
                    😊 Kohdassa 13 sinua pyydettiin asentamaan lataamaan tietojasi. Ikkunan pitäisi olla auki internet-selaimessasi, jos et ole sulkenut sitä kohdan 13 jälkeen.
                  </span>
              }
            }
          />
          <figure>
            <img src={uploadData2Image} alt="Asenna sovellus" />
          </figure>
        </section>

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">😀</span>
            Tietosi ovat nyt Omatietovarannossa ja voit alkaa tarkastelemaan niitä. 
          </p>
        </section>



        <CallToAction action="/ohjeet/sensotrend-connect">&larr; Edellinen</CallToAction>
        <CallToAction action="/ohjeet/sensotrend-dashboard-intro" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsUploader;
