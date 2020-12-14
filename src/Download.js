import React, { Fragment, useEffect, useState } from 'react';
import { Link, Redirect, useHistory, useParams } from 'react-router-dom';

import { dev } from './Routes';
import uploaderImage from './images/sensotrend_uploader_startup.png'
import './downloads.css';
import './form.css';

function Download() {

  const history = useHistory();
  const { os } = useParams();
  const downloadFile = `/download/uploader?os=${os}`;

  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (!dev) {
      window.location = downloadFile;
    }
  }, [downloadFile]);

  if (!os) {
    return (
      <Redirect to="/uploader" />
    );
  }

  function processForm(event) {
    event.preventDefault();
    history.push('/upload');
  }

  return (
    <Fragment>
      <header>
        <h1>Asenna Uploader!</h1>
      </header>
      <main id="download">
        <section>
          <p>
            <strong>
              Asennustiedoston pitäisi nyt latautua koneellesi.
            </strong>
          </p>
          <p>
            Mikäli lataus ei käynnistynyt, lataa tiedosto <a download href={downloadFile}
            >tästä</a>.
          </p>
          <p>
            Jos tarvitset apua sovelluksen asentamisessa, lue <strong><Link
            to="/instructions/installation">yksityiskohtaiset asennusohjeet</Link></strong>.
          </p>
        </section>
        <section>
          <figure>
            <img src={uploaderImage} alt="Ruutukaappaus Sensotrend Uploader -sovelluksesta"></img>
            <figcaption>Asennetun tiedoston pitäisi näyttää suunnilleen tällaiselta.</figcaption>
          </figure>
        </section>
        <section>
          <form onSubmit={processForm}>
            <p>
              <strong>
                Kun olet saanut sovelluksen asennettua, pääset siirtämään tietojasi
                Omatietovarantoon.
              </strong>
            </p>
            <div>
              <input
                id="installed"
                type="checkbox"
                name="installed"
                title="Valitse tämä, kun olet saanut Sensotrend Uploader -sovelluksen asennettua
                omalle tietokoneellesi."
                checked={installed}
                onChange={(event) => setInstalled(event.target.checked)}
              />
              <label htmlFor="installed">Olen asentanut Sensotrend Uploader -sovelluksen</label>
            </div>
          <input
            type="submit"
            title="Siirry Sensotrend Dashboard -sovellukseen"
            disabled={!installed}
            value="Siirrä tietoja!"
          />
          </form>
        </section>
      </main>
    </Fragment>
  );
}

export default Download;
