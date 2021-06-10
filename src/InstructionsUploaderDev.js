import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import ceDocument from './insructions/DECO-T5-DC-MDD_EU_Declaration_of_Conformity_-_Sensotrend_Uploader_-_signed.pdf';
import BuildTime from './BuildTime';
import ce from './images/ce.svg';
import manufacturer from './images/manufacturer.png';
import manufacturingDate from './images/manufacturingDate.png';
import udi from './images/udi.png';
import './instructions.css';
import './index.css';

function UploaderInstructions() {
  return (
    <Fragment>
      <header>
        <h1 id="SensotrendUploader">Sensotrend Uploader</h1>
      </header>
      <main id="instructions" className="textPage">
        <section id="intendeduse">
          {/* This section includes the "intended target groups with clear indications". 
              Ref. 
                - CLIN-T2-PL Clinical Evaluation Plan, clause 4.1, and
                - MDR annex XIV, clause 1, 3rd bullet, and annex I, clause 23.4, subclause b).
          */}
          <h2>Turvallisuustietoja</h2>
          {/* Language reguirements are coming from finnish law 629/2010, 12 §*/}
          <small><Link to="/instructions/sensotrend-uploaderSE">Säkerhetsinformation på svenska</Link></small>
          <h3>Sovelluksen käyttötarkoitus</h3>
          <p>
            Sensotrend Uploader on tietokoneelle asennettava sovellus, joka tukee diabeteksen hoitoa 
            siirtämällä tietoja verensokerimittareista ja -sensoreista sekä insuliinipumpuista ja vastaavista 
            laitteista pilvipalveluihin.
          </p>
          <p>
            Sensotrend Uploader on suunniteltu hoidostaan vastuussa oleville diabeetikolle. 
            Emme kuitenkaan halua rajoittaa sovelluksen käyttöä pelkästään tähän käyttäjäryhmään. Muilla 
            käyttäjäryhmillä katsomme hoidosta vastuussa olevan tahon olevan vastuussa myös Sensotrend 
            Uploaderin käytöstä.
          </p>
        </section>
        <section id="contraindications">
          {/* This section includes the "contra-indications". 
              Ref. 
                - CLIN-T2-PL Clinical Evaluation Plan, clause 4.1, and
                - MDR annex XIV, clause 1, 3rd bullet, and annex I, clause 23.4, subclause b).
          */}
          <h3>Rajoituksia</h3>
          <p>
            {/* This clause is for MDR, annex I, clause 23.4, subclause w).*/}
            Sovelluksen käyttö ei korvaa terveydenhuollon ammattilaisen antamaa hoitoa, vaan täydentää sitä. 
            Jos hoitotasapainossasi tapahtuu merkittäviä muutoksia, ota yhteyttä sinua hoitavaan terveydenhuollon 
            yksikköön.
          </p>
          <p>
            Älä tee merkittäviä muutoksia hoitoosi pelkkien Sensotrend Uploaderin siirtämien tietojen perusteella. 
            Ennen hoitopäätöstä tulee Sensotrend Uploaderin siirtämiä tietoja verrata alkuperäisen tietolähteen 
            tietoihin sen varmistamiseksi, että koko tiedonsiirtoketju on toiminut luotettavasti.
          </p>
          <p>
            {/* This clause is for MDR, annex I, clause 23.4 subclause z).*/}
            Jos sovelluksen käytön yhteydessä ilmenee vakavia vaaratilanteita, niistä tulee ilmoittaa 
            asiakastukeemme <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a> ja 
            valvontaviranomaiselle.
          </p>
          <h3>Järjestelmävaatimuksiin liittyviä tietoja</h3>
          <p>
            {/* This clause is for MDR, annex I, clause 23.4, subclause ab).*/}
            Sensotrend Uploader on suunniteltu toimimaan nykyaikaisilla Windows-, Mac- ja Linux-tietokoneilla. 
            Toimintaa kaikilla markkinoilla olevilla kokoonpanoilla ei kuitenkaan pystytä erikseen varmistamaan. 
            Jos havaitset virheellistä, odottamatonta tai puutteellista toimintaa, joka saattaa johtua käyttämistäsi 
            laitteista tai ohjelmistoista, pyydämme sinua ottamaan yhteyttä 
            asiakastukeemme <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>, jotta voimme selvittää 
            ja mahdollisuuksiemme mukaan korjata ongelman.
          </p>
          <p>
            Älä käytä sovellusta terveytesi ja hoitotasapainosi seurantaan käytettyjen tietojen siirtämiseen, jos se 
            vaikuttaa toimivan virheellisesti.
          </p>
        </section>
        <section>
          <h2>Laitekohtaiset tiedonsiirto-ohjeet</h2>
          <ul>
            <li><Link to="/instructions/uploader-abbottLibre">Abbott FreeStyle Libre</Link></li>
            <li><Link to="/instructions/uploader-abbottLite">Abbott FreeStyle Lite &amp; Freedom Lite</Link></li>
            <li><Link to="/instructions/uploader-abbottNeo">Abbott FreeStyle Precision/Optium Neo </Link></li>
            <li><Link to="/instructions/uploader-abbottXtra">Abbott Precision Xtra </Link></li>
            <li><Link to="/instructions/uploader-animas">Animas </Link></li>
            <li><Link to="/instructions/uploader-ascensiaContourNextMeter">Ascensia (Bayer) Contour Next </Link></li>
            <li><Link to="/instructions/uploader-ascensiaContour">Ascensia (Bayer) Contour Next EZ, Contour tai Contour Link </Link></li>
            <li><Link to="/instructions/uploader-caresens">CareSens N Premier &amp; Dual </Link></li>
            <li><Link to="/instructions/uploader-caresensBt">CareSens N Premier &amp; Dual (Bletoothia käyttäen) </Link></li>
            <li><Link to="/instructions/uploader-dexcom">Dexcom </Link></li>
            <li><Link to="/instructions/uploader-insuletOmnipod">Insulet OmniPod </Link></li>
            <li><Link to="/instructions/uploader-insuletOmnipodDASH">Insulet OmniPod DASH </Link></li>
            <li><Link to="/instructions/uploader-medtronic">Medtronic 523, 723, Veo tai 530G (Contour Next Link -mittaria käyttäen) </Link></li>
            <li><Link to="/instructions/uploader-medtronic6xG">Medtronic 630G, 640G, 670G (Contour Next Link 2.4 -mittaria käyttäen) </Link></li>
            <li><Link to="/instructions/uploader-oneTouchVerio">OneTouch Verio, Verio Flex ja Verio Reflect </Link></li>
            <li><Link to="/instructions/uploader-oneTouchVerioIQ">OneTouch VerioIQ </Link></li>
            <li><Link to="/instructions/uploader-oneTouchUltraMini">OneTouch UltraMini </Link></li>
            <li><Link to="/instructions/uploader-oneTouchUltra2">OneTouch Ultra 2 </Link></li>
            <li><Link to="/instructions/uploader-roche">Roche Accu-Chek Aviva Connect, Guide &amp; Guide Me </Link></li>
            <li><Link to="/instructions/uploader-tandem">Tandem </Link></li>
            <li><Link to="/instructions/uploader-trivia">Trividia Health True Metrix ja True Metrix Air </Link></li>
            <li><Link to="/instructions/uploader-triviaGo">Trividia Health True Metrix Go </Link></li>
          </ul>
        </section>
        <aside id="label">
          {/* This section includes the label. 
            Ref. MDR annex XIV, clause 1, 3rd bullet, and annex I, clause 23.2.
          */}
          <h2>Tuotetiedot</h2>
          {/* This clause is for MDR, annex I, clause 23.2, subclauses a) and b).*/}
          {/* Date of manufacture is for MDR, annex I, clause 23.2, subclause j).
              Date format is specified in ISO 1041:2008 & A1:2013, clause 4.4.
              -> 2021-06-04 Version and date moved to the about-label in the app.
          */}
          <p>Sensotrend Uploader</p>
          {/* This clause is for MDR, annex I, clause 23.2, subclause q).*/}
          <section id="ce">
            <figure>
              <img alt="CE" src={ce} />
              {/* ISO 1041:2008 & A1:201, part 15, says CE mark should be acccompanied
              with the year of first CE marking */}
              <figcaption>2021</figcaption>
            </figure>
            <p>Sensotrend Uploader on luokan I lääkinnällinen laite.</p>
            <p>Ks. <a href={navigator.userAgent === 'ReactSnap'
              ? `https://www.sensotrend.fi/connect${ceDocument}`
              : ceDocument}
              rel="noopener noreferrer" target="_blank">vaatimustenmukaisuusvakuutus</a>.
            </p>
          </section>
          <section id="device">
              {/* This clause is for MDR, annex I, clause 23.2, subclause h).*/}
            <img alt="Laitetunniste" title="Laitetunniste" src={udi} />
            <p>D-FIMF000000500SU000001QT</p>
          </section>
          <section id="date">
              {/* Date of manufacture is for MDR, annex I, clause 23.2, subclause j).
                Date format is specified in ISO 1041:2008 & A1:2013, clause 4.4.
              */}
            <img alt="Valmistuspäivä" title="Valmistuspäivä" src={manufacturingDate} />
            {BuildTime}
          </section>
          <section id="manufacturer">
            <img alt="Valmistaja" title="Valmistaja" src={manufacturer} />
            <address>Sensotrend Oy<br />
              Tampellan esplanadi 19 A 55<br />
              33180 Tampere<br />
              <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>
            </address>
          </section>
        </aside>
        <footer>
          {/* The date is for MDR, annex I, clause 23.4, subclause y).
          Date format is specified in ISO 1041:2008 & A1:2013, clause 4.4.
          */}
          <small>2021-06-10</small>
        </footer>
      </main>
    </Fragment>
  );
}

export default UploaderInstructions;
