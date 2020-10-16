import React, { Fragment, useEffect } from 'react';
import { Link, Redirect, useParams } from 'react-router-dom';

import { dev } from './Routes';
import './downloads.css';

function Download() {

  const { os } = useParams();

  const downloadFile = `/download/uploader?os=${os}`;

  useEffect(() => {
    if (!dev) {
      window.location = downloadFile;
    }
  }, []);

  if (!os) {
    return (
      <Redirect to="/uploader" />
    );
  }

  return (
    <Fragment>
      <header>
        <h1>Latausohjeet</h1>
      </header>
      <main id="download">
        <section>
          <p>
            Asennustiedoston pitäisi nyt latautua koneellesi.
          </p>
          <p>
            Mikäli lataus ei käynnistynyt, lataa tiedosto <a download href={downloadFile}
            >tästä</a>.
          </p>
          <p>
            Jos tarvitset apua sovelluksen asentamisessa, lue <strong><Link
            to="/instructions/installation">yksityiskohtaiset asennusohjeet</Link></strong>.
          </p>
          <p>
            Jos tarvitset apua tietojen lataamisessa, lue <strong><Link
            to="/instructions/upload">laitekohtaiset Latausohjeet</Link></strong>.
          </p>
        </section>
        <section>
          <p>
            <strong>
              Kun olet saanut tiedot ladattua, voit tarkastella niitä Omatietovarannosta.
            </strong>
          </p>
          <Link className="button" to="/dashboard">
            Tarkastele tietoja!
          </Link>
        </section>
      </main>
    </Fragment>
  );
}

export default Download;
