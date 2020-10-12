import React, { Fragment, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";

import InstructionBlock from './InstructionBlock';
import uploaderLoginImage from './images/uploader-login.png';
import uploaderSendDeviceImage from './images/uploader-libre-2.png';
import uploaderUploadingImage from './images/uploader-libre-3.png';
import uploaderFinishImage from './images/uploader-libre-4.png';
import uploaderChooseDevicesImage from './images/uploader-libre-problem-1.png';
import uploaderTryAgainImage from './images/uploader-libre-problem-2.png';
import uploaderSearchWin from './images/uploader-search-win.png';
import omatietovarantoImage from './images/omatietovaranto.png';

import './instructions.css';

function InstructionsUploaderLibre() {  

  // Quick fix for scrolltotop
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Uploader - Abbott Freestyle Libre</h3>
      </header>
      <main id="instructions">
        
      <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">🤗</span>
            Tässä sinulle ohjeet Abbott FreeStyle Libren lukijan tietojen purkamiseksi Omatietovarantoon!
          </p>
        </section>

        <section>
         <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Ensimmäisellä käyttökerralla Sensotrend Uploader -sovellus avaa sinulle kirjautumissivun.</h4> Kirjoita tähän käyttäjätunnuksenasi toimiva sähköpostiosoite ja Sensotrend-palveluiden salasanasi (1) ja paina sen jälkeen “Kirjaudu”-painiketta (2). Jos valitset tältä sivulta “Muista minut” (3), tapahtuu kirjautuminen jatkossa automaattisesti.
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Miten saan Sensotrend Uploaderin käyntiin?" :
                  <Fragment>
                    <span>
                      😊 Sensotrend Uploader on asennettuna tietokoneellesi, jos olet suorittanut asennusohjeemme mukaiset toimenpiteet. Jos Sensotrend Uploaderia ei löydy työpöydältä, voit yrittää etsiä sitä ruudun vasemmassa alakulmassa olevalla hakutoiminnolla (Win).
                    </span>
                    <figure>
                      <img src={uploaderSearchWin} alt="Hakutoiminto" />
                    </figure>
                  </Fragment>
              }
            }
          />
        <figure>
          <img src={uploaderLoginImage} alt="Uploader kirjautumisnäkymä" />
        </figure>
        </section>
        
        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Sensotrend Uploaderin sovellusikkunan pitäisi näyttää tältä.</h4> Kun haluat ladata tietosi Omatietovarantoon, kytke FreeStyle Libren lukija tietokoneeseen USB-kaapelilla ja paina sen jälkeen “Lähetä”-painiketta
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
                  </Fragment>,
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
                <h4>Aloitettuasi tiedonsiirron, "Lataa"-painikkeen tilalle tulee näkyviin tiedonsiirron edistymisestä kertova viesti (1).</h4>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Tietojen lähettäminen pysähtyy, eikä tunnu jatkuvan ollenkaan." :
                  <span>
                    😅 Valitettavasti tietojen siirto kestää hetken. Odota siis vielä hetki. Jos tietojen lähettäminen ei ole 10 minuutin kuluttua valmis, on todennäköisesti jokin oikeasti vialla.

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
                <h4>Kun lataus on päättynyt, näyttää Sensotrend Uploaderin sovellusikkuna tältä.</h4> Tiedot on nyt lähetetty onnistuneesti. Suuren tietomäärän siirtäminen Omatietovarantoon kestää hetken, minkä vuoksi sinne lähetetyt tiedot tulevat näkyviin joissain tilanteissa vasta puolen tunnin kuluttua. Kun tiedot ovat siirtyneet Omatietovarantoon, pääset tarkastelemaan niitä klikkaamalla “Katso tietoja” -painikketta (1).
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
            Tiedot on nyt purettu onnistuneesti Omatietovarantoon! Voit tarkastella niitä Dashboard-sovelluksellamme tai suoraan Omatietovarannon hyvinvointitiedoista.
          </p>
          <p>
          <h4>Ohjeita ja vinkkejä tietojesi tarkasteluun ja hyödyntämiseen Dashboard-sovelluksellamme löydät tästä <Link to="/ohjeet/dashboard">ohjeesta.</Link></h4>
          </p>
          <p>
          <h4>Tietojasi voit katsella myös suoraan Omakannan kautta, jos haluat tarkastella niitä yksittäisinä mittaustuloksina ilman visualisointia.</h4> Tähän näkymään pääset kirjautumalla Omakantaan osoitteessa <a href="https://kanta.fi" target="_blank">https://kanta.fi</a> ja valitsemalla Hyvinvointitiedot. Glukoosimittausten tulokset näkyvät "Mittaustuloksissa" ja insuliiniannostelu kohdassa "Otetut lääkkeet".
          </p>
          <figure>
            <img src={omatietovarantoImage} alt="Omatietovarannon hyvinvointitiedot" />
          </figure>
        </section>
      </main>
    </Fragment>
  );
}

export default InstructionsUploaderLibre;
