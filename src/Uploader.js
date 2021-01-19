import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import CallToAction from './CallToAction';
import './downloads.css';

const [Windows, Mac, Linux, unknown] = ['Windows', 'Mac', 'Linux', 'unknown'];

export const OS =
(navigator.appVersion.indexOf('Win') >= 0 && Windows) ||
(navigator.appVersion.indexOf('Mac') >= 0 && Mac) ||
(navigator.appVersion.indexOf('Linux') >= 0 && Linux) ||
(navigator.appVersion.indexOf('X11') >= 0 && Linux) ||
unknown;

const others = [Windows, Mac, Linux].filter(os => os !== OS);

function Uploader() {

  return (
    <Fragment>
      <header>
        <h1>Sensotrend Uploader</h1>
      </header>
      <main id="uploader">
        <p>
          Sensotrend Uploader on saatavissa eri käyttöjärjestelmille.
        </p>
        <p>
          Valitse alta oikea asennustiedosto tietokoneesi käyttöjärjestelmän mukaan.
        </p>
        { OS !== unknown
        ? (
          <Fragment>
            <h3>
              Paras veikkauksemme sinulle:
            </h3>
            <CallToAction action={`/download/${OS}`}>
              {`Lataa ${OS}-versio`}
            </CallToAction>
            <h3>
              Muut käyttöjärjestelmät:
            </h3>
          </Fragment>
        )
        : undefined
        }
        { others.map(os => (
          <div key={os}>
            <Link className="small button" to={`/download/${os}`}>
              {`Lataa ${os}-versio`}
            </Link>
          </div>
        ))}
        <p className="skip"><small><Link to="/upload">Ohita</Link></small></p>
      </main>
    </Fragment>
  );
}

export default Uploader;
