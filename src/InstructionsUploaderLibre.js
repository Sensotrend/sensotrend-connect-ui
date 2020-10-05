import React, { Fragment } from 'react';
import { Link } from "react-router-dom";

import InstructionBlock from './InstructionBlock';
import uploaderImage from './images/uploader-libre-1.png';
import uploaderSendDeviceImage from './images/uploader-libre-2.png';
import uploaderUploadingImage from './images/uploader-libre-3.png';
import uploaderFinishImage from './images/uploader-libre-4.png';
import uploaderChooseDevicesImage from './images/uploader-libre-problem-1.png';
import uploaderTryAgainImage from './images/uploader-libre-problem-2.png';

import './instructions.css';

function InstructionsUploaderLibre() {
  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Uploader - Abbot Freestyle Libre</h3>
      </header>
      <main id="instructions">
      <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">🤗</span>
            Tässä sinulle ohjeet Abbot FreeStyle Libren lukijan tietojen purkamiseksi Omatietovarantoon!
          </p>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Kun käynnistät Sensotrend Uploader -sovelluksen, sovellusikkunan pitäisi näyttää tältä.</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Abbott FreeStyle Libre ei näy Sensotrend Uploader -sovellusikkunassa." :
                  <Fragment>
                    <span>
                      😊 Saat sen näkyviin valitsemalla oikean yläkulman alasvetovalikosta “Valitse laitteet” (1), valitsemalla luettelosta Abbott FreeStyle Libre (2) ja painamalla “Valmis”-painiketta (3).
                    </span>
                    <figure>
                      <img src={uploaderChooseDevicesImage} alt="Valitse laitteet" />
                    </figure>
                  </Fragment>
              }
            }
          />
        <figure>
          <img src={uploaderImage} alt="Uploader näkymä" />
        </figure>
        </section>
        
        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Kun haluat ladata tietosi Omatietovatantoon,</h4> kytke FreeStyle Libren lukija tietokoneeseen USB-kaapelilla paina sen jälkeen “Lähetä”-painikkeella (1).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Tietojen lähetys ei onnistu. Näyttöön tulee virheilmoitus." :
                  <Fragment>
                    <span>
                    😊 Sovellus ei jostain syystä saa yhteyttä laitteeseesi. Yritä kytkeä FreeStyle Libren lukija uudelleen tietokoneeseesi ja paina sen jälkeen “Yritä uudelleen” -painiketta (1). Jos tämäkään ei auta, kannattaa tietokone käynnistää uudelleen ja yrittää vielä kerran.
                  </span>
                  <figure>
                    <img src={uploaderTryAgainImage} alt="Yritä uudelleen" />
                  </figure>
                </Fragment>
              }
            }
          />
        <figure>
          <img src={uploaderSendDeviceImage} alt="Lähetä laitteet" />
        </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Aloitettuasi tiedonsiirron, Lataa-painikkeen tilalle tulee näkyviin tiedonsiirron edistymisestä kertova viesti (1).</h4> Suuren tietomäärän siirto Omatietovarantoon kestää kauan. 20 minuutin latausaika, jossa lataus pysähtyy 75 % kohdalle, on aivan tyypillistä. Varaathan siis tietojen purkuun riittävästi aikaa!
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Tietojen lähettäminen pysähtyy, eikä tunnu jatkuvan ollenkaan." :
                  <span>
                    😅 Valitettavasti tietojen siirto kestää melko kauan. Odota siis vielä hetki. Jos tietojen lähettäminen ei ole puolen tunnin kuluttua valmis, on todennäköisesti jokin oikeasti vialla.

                  </span>
              }
            }
          />
        <figure>
          <img src={uploaderUploadingImage} alt="Lataus" />
        </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Kun lataus on päättynyt, näyttää Sensotrend Connectin sovellusikkuna tältä.</h4> Tiedot ovat nyt siirtyneet Omatietovarantoon ja niitä pystyy tarkastelemaan niitä klikkaamalla “Katso tietoja” -painikketta (1). Takaisin aloitusnäyttöön pääset “OK”-painikkeella (2).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Lähetin tietoni Omatietovarantoon, mutta ne eivät näy siellä." :
                  <span>
                    😊 Kun lähetettäviä tietoja on paljon, ne eivät näy heti Omatietovarannossa. Kannattaa käydä katsomassa puolen tunnin kuluttua uudelleen. Silloin ne jo todennäköisesti näkyvät.
                  </span>
              }
            }
          />
        <figure>
          <img src={uploaderFinishImage} alt="Valmis" />
        </figure>
        </section>

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">🤗</span>
            Tiedot on nyt purettu onnistuneesti Omatietovarantoon! Voit tarkastella niitä Dashboard-sovelluksellamme.
          </p>
          <p>
            Ohjeita ja vinkkejä tietojesi tarkasteluun ja hyödyntämiseen löydät tästä <Link to="/ohjeet/dashboard">ohjeesta.</Link>
          </p>
        </section>
      </main>
    </Fragment>
  );
}

export default InstructionsUploaderLibre;
