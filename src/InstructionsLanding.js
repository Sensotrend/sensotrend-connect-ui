import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import useDetectPrinting from './useDetectPrinting';

import './instructions.css';

function InstructionsLanding() {
  
  return (
    <Fragment>
      <header>
        <h1>Ohjeet</h1>
      </header>
      <main  id="instructions">
        <section>
          <h3>Tällä sivulla on koostettuna ohjeet ja linkit Sensotrend hoitopolun käyttämiseen ja käyttöönottoon</h3>
          <p>
            Jos olet ottamassa palvelua käyttöön ensimmäistä kertaa, <Link to="/ohjeet/sensotrend-connect">aloita tästä!</Link> 
          </p>
          <p>
            <b>Linkit:</b>
          </p>
            <ul>
              <li>
                <Link to="/ohjeet/sensotrend-connect">Ensimmäinen käyttöönotto - Sensotrend Connect</Link>   
              </li>
              <li>
                <Link to="/ohjeet/sensotrend-uploader">Ensimmäinen käyttöönotto - Sensotrend Uploader</Link> <br />
                (Täältä löydät myös listan laitekohtaisista ohjeista tietojen lataamiseen laitteista.)
              </li>
              <li>
                <Link to="/ohjeet/sensotrend-dashboard-intro">Ensimmäinen käyttöönotto - Sensotrend Dashboard</Link>   
              </li>
              <li>
                <Link to="/ohjeet/dashboard">Sensotrend Dashboard palvelun käyttö</Link>   
              </li>
            </ul>
          <p>
            Ladattavat (printattavat) pdf ohjeet, ovat ladattavissa kultakin sivulta aloituskappaleen linkistä, jos sellainen on saatavilla.
          </p>
        </section>
      </main>
    </Fragment>
  );
}

export default InstructionsLanding;
