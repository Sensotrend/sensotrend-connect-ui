import React, { Fragment } from 'react';

import CallToAction from './CallToAction';

function View() {

  return (
    <Fragment>
      <header>
        <h1>Tarkastele tietoja!</h1>
      </header>
      <main id="view">
        <section>
          <p>
            <strong>
              Voit nyt tarkastella tietojasi Omatietovarannossa Sensotrend Dashboard -sovelluksen
              avulla.
            </strong>
          </p>
          <p>
            Huomaathan, että mikäli juuri latasit tietosi, saattaa kestää joitain minuutteja (jopa
            puoli tuntia) ennen kuin kaikki tiedot ovat tallentuneet Omatietovarantoon.
          </p>
          <p>
            Voit siis halutessasi myös hyvillä mielin pitää tässä välissä pienen tauon ja onnitella
            itseäsi palvelun käyttöönotosta!
          </p>
          <CallToAction action="/dashboard">
            Tarkastele tietoja!
          </CallToAction>
        </section>
      </main>
    </Fragment>
  );
}

export default View;
