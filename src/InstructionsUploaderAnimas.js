import React, { Fragment } from 'react';
import { Link } from "react-router-dom";

import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiHuggingFace from './images/emojiHuggingFace.png';
import emojiGrinningSweat from './images/emojiGrinningSweat.png';

import InstructionBlock from './InstructionBlock';
import uploaderLoginImage from './images/uploader-login.png';
import uploaderSelectDeviceImage from './images/uploader-animas-1.png';
import uploaderSendDeviceImage from './images/uploader-animas-2.png';
import uploaderUploadingImage from './images/uploader-animas-3.png';
import uploaderFinishImage from './images/uploader-animas-4.png';
import uploaderChooseDevicesImage from './images/uploader-animas-problem-1.png';
import uploaderTryAgainImage from './images/uploader-animas-problem-2.png';
import uploaderFindDeviceImage from './images/sensotrend_uploader-scroll.png';
import uploaderSearchWin from './images/uploader-search-win.png';
import omatietovarantoImage from './images/omatietovaranto.png';
import animasCableImage from './images/animas_cable.png';
import animasIRImage from './images/animas_IR.png';

import './instructions.css';
import pdf from './insructions/uploader-animas.pdf';

export function UploaderLogin(props) {
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>Sensotrend Uploader -sovellus avaa käynnistyessään sinulle kirjautumissivun, jos et ole vielä kirjautuneena palveluumme.</h4> 
            <p>Kirjoita tähän käyttäjätunnuksenasi toimiva sähköpostiosoite ja Sensotrend-palveluiden salasanasi (1) ja paina sen jälkeen “Kirjaudu”-painiketta (2). Jos valitset tältä sivulta “Muista minut” (3), tapahtuu kirjautuminen jatkossa automaattisesti.</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Miten saan Sensotrend Uploaderin käyntiin?" :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Sensotrend Uploader on asennettuna tietokoneellesi, jos olet suorittanut asennusohjeemme mukaiset toimenpiteet. Jos Sensotrend Uploaderia ei löydy työpöydältä, voit yrittää etsiä sitä ruudun vasemmassa alakulmassa olevalla hakutoiminnolla (Win).
                </span>
                <figure>
                  <img src={uploaderSearchWin} alt="Hakutoiminto" />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderLoginImage} alt="Uploader kirjautumisnäkymä" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderChooseDevices(props) {
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>Ensimmäisellä käyttökerralla Sensotrend Uploader pyytää sinua valitsemaan käyttämäsi laitteet.</h4> 
            <p>Valitse luettelosta Animas (1) ja paina “Valmis”-painiketta (2).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Animast ei löydy luettelosta" :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Luettelo on sen verran pitkä, että se ei mahdu näytölle kerralla. Voit selata luetteloa näkymän oikeassa laidassa olevasta palkista (1).
                </span>
                <figure>
                  <img src={uploaderFindDeviceImage} alt="HakutoimintoOikean laitteen haku luettelosta" />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderSelectDeviceImage} alt="Laitteen valintanäkymä" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderOmatietovaranto(props) {
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>Sensotrend Uploaderin sovellusikkunan pitäisi näyttää tältä.</h4> 
            <p>Kun haluat ladata tietosi Omatietovarantoon, kytke IR-kaapeli tietokoneen USB-porttiin. Irrota tämän jälkeen insuliinipumppu ja kytke se "Suspend"-tilaan. Aseta IR-kaapeli ja insuliinipumppu kuvan mukaisesti siten, että infrapunayhteys muodostuu. Paina lopuksi “Lähetä”-painiketta (1).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Animas ei näy Sensotrend Uploader -sovellusikkunassa." :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Saat sen näkyviin valitsemalla oikean yläkulman alasvetovalikosta “Valitse laitteet” (1), valitsemalla luettelosta Animas (2) ja painamalla “Valmis”-painiketta (3).
                </span>
                <figure>
                  <img src={uploaderChooseDevicesImage} alt="Valitse laitteet" />
                </figure>
              </Fragment>,
            "Mikä on IR-kaapeli?" :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Tarvittava kaapeli on kuvan mukainen infrapunayhteyden mahdollistava IR-kaapeli,  joka toimitetaan tyypillisesti insuliinipumpun mukana. Ilman tätä kaapelia tietojen purkaminen Animas insuliinipumpustasi ei onnistu.
                </span>
                <figure>
                  <img src={animasCableImage} alt="Animas kaapeli" />
                </figure>              
              </Fragment>,
            "En saa muodostettua infrapuna-yhteyttä tietokoneen ja insuliinipumppuni välillä." :
              <Fragment>
                <span className="answers">
                <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Kohdista pumpun takaosa kuvan mukaisesti infrapunakaapelin päähän. Ihannetapauksessa kaapeli ja laite ovat muutaman sentin päässä toisistaan. Jos pumppu ja IR-sovitin eivät saa yhteyttä toisiinsa, yritä kääntää kaapelin päätä sivulle tai nosta IR-sovitinta saadaksesi pumppu ja kaapeli kohdennettua paremmin.
              </span>             
              </Fragment>,
            "Tietojen lähetys ei onnistu. Näyttöön tulee virheilmoitus." :
              <Fragment>
                <span className="answers">
                <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Sovellus ei jostain syystä saa yhteyttä laitteeseesi. Yritä kytkeä Animasin insuliinipumppu uudelleen tietokoneeseesi ja paina sen jälkeen “Yritä uudelleen” -painiketta (1). Jos tämäkään ei auta, käy läpi alla oleva tarkistuslista.
              </span>
              <figure>
                <img src={uploaderTryAgainImage} alt="Yritä uudelleen" />
              </figure>
              <span>
                <p><b>Tarkistuslista ongelman selvittämiseksi:</b></p>
                <p>1. Varmista, että olet asentanut Sensotrend Uploaderin uusimman version.</p>
                <p>2. Irrota IR-kaapeli tietokoneesta ja kytke se uudelleen. Odota hetki ennen kuin painat uudelleen "Lähetä"-painiketta.</p>
                <p>3. Jos käytät USB-hubia, irrota se ja kytke uudelleen tietokoneeseen. Odota hetki ennen kuin painat uudelleen "Lähetä"-painiketta.</p>
                <p>4. Jos käytät Windows-tietokonetta, varmista, että olet asentanut uusimmat Windows-päivitykset, koska päivitysten puute voi estää tietokonetta tunnistamasta laitetta oikein.</p>                 </span>
            </Fragment>
          }
        }
        restContent = {
          <Fragment>
            <figure>
              <img src={uploaderSendDeviceImage} alt="Lähetä laitteet" />
            </figure>
            <figure>
              <img src={animasIRImage} alt="Animas IR-yhteys" />
            </figure> 
          </Fragment>
        }
      />   
    </section>
  )
}

export function UploaderTransfer(props) {
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>Aloitettuasi tiedonsiirron, "Lähetä"-painikkeen tilalle tulee näkyviin tiedonsiirron edistymisestä kertova viesti (1).</h4>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Tietojen lähettäminen pysähtyy, eikä tunnu jatkuvan ollenkaan." :
              <span className="answers">
                <img src={emojiGrinningSweat} alt="Emoji Grinning Face with Sweat" /> Valitettavasti tietojen siirto kestää hetken. Odota siis vielä hetki. Jos tietojen lähettäminen ei ole 10 minuutin kuluttua valmis, on todennäköisesti jokin oikeasti vialla.

              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderUploadingImage} alt="Lataus" />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderComplete(props) {
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>Kun lataus on päättynyt, näyttää Sensotrend Uploaderin sovellusikkuna tältä.</h4> 
            <p>Tiedot on nyt lähetetty onnistuneesti. Suuren tietomäärän siirtäminen Omatietovarantoon kestää hetken, minkä vuoksi sinne lähetetyt tiedot tulevat näkyviin joissain tilanteissa vasta puolen tunnin kuluttua. Kun tiedot ovat siirtyneet Omatietovarantoon, pääset tarkastelemaan niitä klikkaamalla “Katso tietoja” -painikketta (1).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Lähetin tietoni Omatietovarantoon, mutta ne eivät näy siellä." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> Kun lähetettäviä tietoja on paljon, ne eivät näy heti Omatietovarannossa. Kannattaa käydä katsomassa puolen tunnin kuluttua uudelleen. Silloin ne jo todennäköisesti näkyvät.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={uploaderFinishImage} alt="Valmis" />
          </figure>
        }
      />
    </section>
  )
}

export function Content(props) {
  return(
    <Fragment>
      <UploaderLogin {...props}/>
      <UploaderChooseDevices {...props} />
      <UploaderOmatietovaranto {...props} />
      <UploaderTransfer {...props} />
      <UploaderComplete {...props} />
    </Fragment>
  )
}

function InstructionsUploaderAnimas(props) {

  const isPrinting = (window.location.search.slice(1) === 'print');
  document.body.style.background = (isPrinting) ? "white" : null;
  
  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Uploader - Animas</h3>
      </header>
      <main id="instructions" style={{"--startCounterPrevValue": 0}}>
        <section>
          <p>
            Lataa ohje tulostettavana pdf -versiona 
          { !isPrinting ? 
                <a href={pdf} rel="noopener noreferrer" target="_blank"> täältä.</a> 
                : 
                <span> osoitteesta <a href="https://www.sensotrend.fi/connect/static/media/uploader-animas.d99c7a8b.pdf" rel="noopener noreferrer" target="_blank" className="forceWrap">https://www.sensotrend.fi/connect/static/media/uploader-animas.d99c7a8b.pdf</a></span>}
          </p>
        </section>
       
      <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face"><img src={emojiHuggingFace} alt="Emoji Hugging Face" /></span>
            Tässä sinulle ohjeet Animas Ping ja Vibe insuliinipumppujen tietojen purkamiseksi Omatietovarantoon!
          </p>
        </section>

        <Content isPrinting={isPrinting} />

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face"><img src={emojiHuggingFace} alt="Emoji Hugging Face" /></span>
            Tiedot on nyt purettu onnistuneesti Omatietovarantoon! Voit tarkastella niitä Dashboard-sovelluksellamme tai suoraan Omatietovarannon hyvinvointitiedoista.
          </p>
          <p>
          <h4>Ohjeita ja vinkkejä tietojesi tarkasteluun ja hyödyntämiseen Dashboard-sovelluksellamme löydät tästä { !isPrinting ? <Link to="/ohjeet/dashboard"> ohjeesta.</Link>
          :
          <a href="https://www.sensotrend.fi/connect/ohjeet/dashboard" className="forceWrap"> https://www.sensotrend.fi/connect/ohjeet/dashboard</a>
          }
          </h4>
          </p>
          <p>
          <h4>Tietojasi voit katsella myös suoraan Omakannan kautta, jos haluat tarkastella niitä yksittäisinä mittaustuloksina ilman visualisointia.</h4> Tähän näkymään pääset kirjautumalla Omakantaan osoitteessa <a href="https://kanta.fi" rel="noopener noreferrer" target="_blank">https://kanta.fi</a> ja valitsemalla Hyvinvointitiedot. Glukoosimittausten tulokset näkyvät "Mittaustuloksissa" ja insuliiniannostelu kohdassa "Otetut lääkkeet".
          </p>
          <figure>
            <img src={omatietovarantoImage} alt="Omatietovarannon hyvinvointitiedot" />
          </figure>
        </section>
      {isPrinting ?
        /* Separate QA section here */
        <section id="QAforPrinting">
          <Fragment>
            <h1>Kysymys & Vastaus -osio</h1>
            <span>Kohta</span>
            <UploaderLogin questionAnswerOnly isPrinting />
            <span>Kohta</span>
            <UploaderChooseDevices questionAnswerOnly isPrinting />
            <span>Kohta</span>
            <UploaderOmatietovaranto questionAnswerOnly isPrinting />
            <span>Kohta</span>
            <UploaderTransfer questionAnswerOnly isPrinting />
            <span>Kohta</span>
            <UploaderComplete questionAnswerOnly isPrinting />
          </Fragment>
        </section>
          : null 
        }
      </main>
    </Fragment>
  );
}

export default InstructionsUploaderAnimas;
