import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import CallToAction from './CallToAction';

function Welcome() {
  return (
    <Fragment>
      <header>
        <h1>Tervetuloa!</h1>
      </header>
      <main>
        <section>
          <p>
            Sensotrend Connect auttaa sinua siirtämään tiedot verensokerimittareista,
            glukoosisensoreista ja insuliinipumpuista Kanta-palveluiden Omatietovarantoon.
          </p>
          <p>
            Kun tiedot ovat Omatietovarannossa, voit käyttää haluamiasi sovelluksia tietojen
            visualisointiin ja analysointiin, ja voit myös jakaa tietosi lääkärisi ja hoitajasi
            kanssa.
          </p>
          <CallToAction action="/kanta">
            Aloitetaan!
          </CallToAction>
          <Link
            className="button"
            target="instructions"
            rel="noopener noreferrer"
            to="/instructions/sensotrend-connect"
          >
            Yksityis&shy;kohtaiset ohjeet
          </Link>
        </section>
      </main>
    </Fragment>
  );
}

export default Welcome;
