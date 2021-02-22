import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import manufacturerImage from './images/manufacturer.svg';
import ceImage from './images/ce.svg';
import ceDocument from './insructions/DECO-T5-DC-MDD_EU_Declaration_of_Conformity_-_Sensotrend Connect_-signed.pdf';
import './instructions.css';
import './index.css';

function InstructionsLanding() {

  return (
    <Fragment>
      <header>
        <h1>Ohjeet</h1>
      </header>
      <main id="instructions">
        <section id="onboarding">
          <p>
            Sensotrend Connect -palvelu on tarkoitettu siirtämään, ja tarvittaessa muuntamaan,
            rakenteisessa muodossa tallennettuja diabeteksen tarkkailussa ja hoidossa käytettäviä
            tietoja palvelusta toiseen käyttäjän antaman luvan perusteella.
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
        <section id="productInfo">
          <h2>Tuotetiedot</h2>
          <img class="labeling" src={ceImage} alt="CE" />
          <p>
            Sensotrend Connect on luokan I lääkinnällinen laite. Ks. <a href={
              navigator.userAgent === 'ReactSnap'
              ? `https://www.sensotrend.fi/connect${ceDocument}`
              : ceDocument
            }
            rel="noopener noreferrer" target="_blank">vaatimustenmukaisuusvakuutus</a>.
          </p>
        </section>
        <section id="contact">
          <h2>Yhteystiedot</h2>
          <img
            className="labeling"
            src={manufacturerImage}
            alt="Valmistaja"
          />
          <address>
            Sensotrend Oy<br />
            Tampellan esplanadi 19 A 55<br />
            33180 Tampere<br />
          </address>
        </section>
      </main>
    </Fragment >
  );
}

export default InstructionsLanding;
