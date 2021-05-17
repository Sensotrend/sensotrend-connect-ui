import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import manufacturerImage from './images/manufacturer.svg';
import ceImage from './images/ce.svg';
import BuildTime from './BuildTime';
import ceDocument from './insructions/DECO-T5-DC-MDD_EU_Declaration_of_Conformity_-_Sensotrend_Connect_-_signed.pdf';
import './instructions.css';
import './index.css';

function InstructionsLanding() {

  return (
    <Fragment>
      <header>
        <h1>Ohjeet</h1>
      </header>
      {/* The date is for MDR, annex I, clause 23.4, subclause y).
          Date format is specified in ISO 1041:2008 & A1:2013, clause 4.4.
      */}
      <small>Päivitetty 2021-05-14.</small>
      <main id="instructions">
        <section id="intendeduse">
          {/* This section includes the "intended target groups with clear indications". 
              Ref. 
                - CLIN-T2-PL Clinical Evaluation Plan, clause 4.1, and
                - MDR annex XIV, clause 1, 3rd bullet, and annex I, clause 23.4, subclause b).
          */}
          <h2>Turvallisuustietoja</h2>
          {/* Language reguirements are coming from finnish law 629/2010, 12 §*/}
          <small><Link to="/instructions/sensotrend-connectSE">Säkerhetsinformation på svenska</Link></small>
          <h3>Sovelluksen käyttötarkoitus</h3>
          <p>
            Sensotrend Connect on sovellus, joka tukee diabeteksen hoitoa siirtämällä  
            verensokerimittareiden, glukoosisensoreiden ja insuliinipumppujen sekä vastaavien laitteiden 
            keräämiä tietoja muista sovelluksista ja pilvipalveluista terveydenhuollon tietojärjestelmiin.
          </p>
          <p>
            Sovellus on tarkoitettu kaikille käyttäjäryhmille, joiden tietojen siirron Sensotrend 
            Connectin tukemat tietolähteet ja terveydenhuollon tietojärjestelmät sallivat ja mahdollistavat.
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
            {/* This clause included the risk control action for R15.
                Ref. Risk Management File - Medical issues (RISK-T5-MF)
            */}
            Sovellus ei ole tarkoitettu terveydentilan reaaliaikaiseen seurantaan käytettävien tietojen siirtämiseen.
          </p>
          <p>
            {/* This clause included the risk control action for R5.
                Ref. Risk Management File - Medical issues (RISK-T5-MF)
            */}
            Sovelluksen välittämät mittaustiedot soveltuvat terveydentilasi seurantaan vain kun mittalaitteesi
            on kalibroitu mittalaitevalmistajan ohjeiden mukaisesti.
          </p>
          <p>
            {/* This clause is for MDR, annex I, clause 23.4, subclause w).*/}
            Sovelluksen käyttö ei korvaa terveydenhuollon ammattilaisen antamaa hoitoa, vaan täydentää sitä. 
            Jos hoitotasapainossasi tapahtuu merkittäviä muutoksia, ota yhteyttä sinua hoitavaan terveydenhuollon 
            yksikköön.
          </p>
          <p>
            {/* This clause included the risk control action for R1, R11, R16, R19 and R22.
                Ref. Risk Management File - Medical issues (RISK-T5-MF)
            */}
            Älä tee merkittäviä muutoksia hoitoosi pelkkien Sensotrend Connectin siirtämien tietojen perusteella. 
            Ennen hoitopäätöstä tulee Sensotrend Connectin siirtämiä tietoja verrata alkuperäisen tietolähteen 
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
            Sensotrend Connect on palvelu, jolla ei ole erityisiä käyttäjän laitteisiin liittyviä 
            järjestelmävaatimuksia. Sovelluksen käyttöliittymä on suunniteltu toimimaan käytetyimmillä 
            Internet-selaimilla. Toimintaa kaikilla markkinoilla olevilla selaimilla ei kuitenkaan pystytä erikseen 
            varmistamaan. Jos havaitset virheellistä, odottamatonta tai puutteellista toimintaa, pyydämme sinua ottamaan 
            yhteyttä asiakastukeemme <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>, jotta voimme selvittää 
            ja mahdollisuuksiemme mukaan korjata ongelman.
          </p>
          <p>
            Älä käytä sovellusta terveytesi ja hoitotasapainosi seurantaan käytettyjen tietojen siirtämiseen, jos se 
            vaikuttaa toimivan virheellisesti.
          </p>
        </section>
        <section id="connect">
          <h2>Käyttöönotto</h2>
          <p>
            Lue yksityiskohtaiset <Link to="/instructions/sensotrend-connect"
            >Käyttöönotto-ohjeet</Link> palvelun käyttöönottoon.
          </p>
        </section>
        <section id="upload">
          <h2>Tiedonsiirto</h2>
          <p>
            Voit siirtää tietoja erillisen Sensotrend Uploader -sovelluksen avulla. Katso <Link
            to="/instructions/uploaders">laitekohtaiset tiedonsiirto-ohjeet</Link>.
          </p>
        </section>
        <section id="dashboard">
          <h2>Tietojen tarkastelu</h2>
          <p>
            Voit tarkastella Omatietovarantoon tallennettuja tietoja esimerkiksi <a
            href="/dashboard">Sensotrend Dashboard -sovelluksen</a> avulla. Katso <Link
            to="/instructions/dashboard">ohjeet tietojen tarkasteluun</Link>.
          </p>
        </section>
        <section id="label">
          {/* This section includes the label. 
              Ref. MDR annex XIV, clause 1, 3rd bullet, and annex I, clause 23.2.
          */}
          <h2>Tuotetiedot</h2>
          {/* This clause is for MDR, annex I, clause 23.2, subclauses a) and b).*/}
          {/* Date of manufacture is for MDR, annex I, clause 23.2, subclause j).
              Date format is specified in ISO 1041:2008 & A1:2013, clause 4.4.
          */}
          <p>Sensotrend Connect v{process.env.REACT_APP_VERSION}, {BuildTime}</p>
          {/* This clause is for MDR, annex I, clause 23.2, subclause h).*/}
          <p>UDI-DI: D-FIMF000000500S00000015P</p>
          <img class="labeling" src={ceImage} alt="CE" />
          {/* This clause is for MDR, annex I, clause 23.2, subclause q).*/}
          <p>
            Sensotrend Connect on luokan I lääkinnällinen laite. Ks. <a href={
              navigator.userAgent === 'ReactSnap'
              ? `https://www.sensotrend.fi/connect${ceDocument}`
              : ceDocument
            }
            rel="noopener noreferrer" target="_blank">vaatimustenmukaisuusvakuutus</a>.
          </p>
          <h2>Valmistaja</h2>
          <img
            className="labeling"
            src={manufacturerImage}
            alt="Valmistaja"
          />
          {/* This clause is for MDR, annex I, clause 23.2, subclause c).*/}
          <address>
            Sensotrend Oy<br />
            {/* Address is specified in ISO 1041:2008 & A1:2013, clause 5.1.2.*/}
            Tampellan esplanadi 19 A 55<br />
            33180 Tampere<br />
            Finland<br />
            <br />
            <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a><br />
          </address>
        </section>
      </main>
    </Fragment >
  );
}

export default InstructionsLanding;
