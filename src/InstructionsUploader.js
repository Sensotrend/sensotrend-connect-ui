import React, { Fragment } from 'react';

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import tidepoolImage from './images/tidepool_install_en.png';
import uploaderImage from './images/sensotrend_uploader.png';
import uploaderDevicesImage from './images/sensotrend_uploader_devices.png';
import './instructions.css';

function InstructionsUploader() {
  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Uploader</h3>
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
          <p>
            Windows: <a href="" class="download-link" target="_blank">Lataa</a>
          </p>
          <p>
            Mac: <a href="" class="download-link" target="_blank">Lataa</a>
          </p>
        </section>

        <section class="numbered-section">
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

        <section class="numbered-section">
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Käynnistä nyt asentamasi Sensotrend Uploader.</h4> Sovellus kysyy sinulta sähköpostiosoitetta ja salasanaa (1). Syötä tähän sama sähköpostiosoite ja salasana, jotka annoit aiemmin ja paina sen jälkeen “Kirjaudu”-painiketta (2).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "En muista salasanaani Sensotrend-palveluihin." :
                  <span>
                    😊 Ei hätää. Sovelluksen kirjautumisikkunassa on linkki (1), jonka avulla voit asettaa uuden salasanan.
                  </span>,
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

        <section class="numbered-section">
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
                    <img src={uploaderDevicesImage} alt="Valitse käyttämäsi laitteet vaihtoehdoista" />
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
            <span class="smiley-helper-face">😀</span>
            Loppu häämöttää. <br/><br/>Olet nyt valmis purkamaan laitteidesi keräämiä tietoja Omatietovarantoon. Ei tehdä sitä kuitenkaan ihan vielä, vaan tehdään ensin palvelukokonaisuuden käyttöönotto loppuun.
          </p>
        </section>

        <CallToAction action="/ohjeet/sensotrend-connect">&larr; Takaisin</CallToAction>
        <CallToAction action="/ohjeet/sensotrend-dashboard" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsUploader;
