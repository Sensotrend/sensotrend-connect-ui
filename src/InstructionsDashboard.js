import React, { Fragment } from 'react';

import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiHuggingFace from './images/emojiHuggingFace.png';
import emojiGrinningFace from './images/emojiGrinningFace.png';
import dashboardAGPImage from './images/dashboard-1.png';
import dashboardDayViewImage from './images/dashboard-2.png';
import './instructions.css';
import pdf from './insructions/dashboard.pdf';

function InstructionsDashboard() {

  const isPrinting = (window.location.search.slice(1) === 'print');
  document.body.style.background = (isPrinting) ? "white" : null;

  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Dashboard</h3>
      </header>
      <main id="instructions">

      <section>
          <p>
            Lataa ohje tulostettavana pdf -versiona 
          { !isPrinting ? 
              <a href={pdf} rel="noopener noreferrer" target="_blank"> täältä.</a> 
            : 
              <span> osoitteesta <a href="https://www.sensotrend.fi/connect/static/media/dashboard.aa7337bc.pdf" rel="noopener noreferrer" target="_blank" className="forceWrap">{pdf}</a></span>
          }
          </p>
        </section>

      <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face"><img src={emojiHuggingFace} alt="Emoji Hugging Face" /></span>
            Nyt pääsemme itse asiaan! Visualisoinnit ovat tehokas keino oppia juuri sinun glukoositasapainoosi vaikuttavista asioista.
          </p>
        </section>
        <section>
        Sensotrend Dashboardin aloitusnäkymällä on AGP-raportti, joka koostuu neljästä osasta
        <ol>
          <li>
            <b>Tilastot ja tavoitearvot:</b> Mittaustuloksista laskettuja arvoja ja kansainvälisen suosituksen mukaiset glukoosiarvojen tavoitteet. 
          </li>
          <li>
            <b>Aika glukoosialueilla:</b> Aika tavoitearvojen mukaisilla glukoosialueilla. Tässä kannattaa kiinnittää huomiota siihen, toteutuvatko edellisen kohdan tavoitteet.
          </li>
          <li>
          <b>AGP-kuvaaja:</b> Yhteenveto raportointijaksolta. Kuvaajalta näkee mm., onko korkeita tai matalia glukoosiarvoja erityisen paljon tiettynä vuorokaudenaikana.
          </li>
          <li>
            <b>Päivittäiset glukoosiprofiilit:</b> Profiilikuvaa klikkaamalla näytölle avautuu päivänäkymä, jolla kyseisen vuorokauden tapahtumat on esitetty yksityiskohtaisemmin.
          </li>
        </ol>
        AGP-raportin normaali tarkastelujakso on 14 päivää. Tarkastelujaksosta toiseen pystyy siirtymään “Päivittäiset glukoosiprofiilit” -otsikon (4) päivämääristä tai nuolinäppäimillä. Tarkastelujaksosta voi myös poistaa tietyt päivät klikkaamalla päivittäisten glukoosiprofiilien viikonpäivää tai päivämäärää. 
        <figure>
          <img src={dashboardAGPImage} style={{maxWidth:"100%"}} alt="AGP näkymä" />
        </figure>
      </section>

      <section>
        <p className="smiley-helper">
        <span class="smiley-helper-face"><img src={emojiGrinningFace} alt="Emoji Grinning Face" /></span>
          Yksittäisen päivän tapahtumia pääset tarkastelemaan täältä!
        </p>
      </section>

      <section>
        Päivänäkymä koostuu seuraavista osista
        <ol>
          <li>
            <b>Glukoosikuvaaja:</b> Glukoosiarvojen mittaustulokset vuorokauden ajalta.
          </li>
          <li>
            <b>Muut tallennetut tiedot:</b> Insuliiniannokset ja arvioidut hiilihydraattimäärät.
          </li>
          <li>
          <b>Päivittäiset glukoosiprofiilit:</b> Profiilikuvaa klikkaamalla näytettävä päivä vaihtuu kyseiseen päivään.
          </li>
        </ol>
        Myös tässä näkymässä on mahdollista siirtyä päivästä toiseen “Päivittäiset glukoosiprofiilit” -otsikon (3) päivämääristä tai nuolinäppäimien avulla.
        <figure>
          <img src={dashboardDayViewImage} style={{maxWidth:"100%"}} alt="Päivänäkymä" />
        </figure>
      </section>
      
      <section>
        <p class="smiley-helper">
          <span class="smiley-helper-face"><img src={emojiSmilingFace} alt="Emoji Smiling Face" /></span>
          Vielä loppuun vinkki hyvästä diebetesliiton artikkelista. Tämän avulla voit oikeasti oppia, miten diabeteksen kanssa on helpompi elää omahoitotietoja hyödyntäen!
        </p>
        <a href="https://diabeteslehti.diabetes.fi/blog/2020/09/03/osaatko-hyodyntaa-sensorin-purkudatan-tietoja/">https://diabeteslehti.diabetes.fi/blog/2020/09/03/osaatko-hyodyntaa-sensorin-purkudatan-tietoja/</a>
      </section>
      </main>
    </Fragment>
  );
}

export default InstructionsDashboard;
