import React, { Fragment, useState } from 'react';
import { Link, useHistory } from 'react-router-dom';

import './downloads.css';
import './form.css';

function Upload() {
  const history = useHistory();

  const [uploaded, setUploaded] = useState(false);

  function processForm(event) {
    event.preventDefault();
    history.push('/view');
  }

  return (
    <Fragment>
      <header>
        <h1>Lataa tietoja!</h1>
      </header>
      <main id="upload">
        <section>
          <p>
            Kun olet saanut Sensotrend Uploader -sovelluksen asennettua, on aika siirtää tietoja
            sen avulla Omatietovarantoon.
          </p>
        </section>
        <section>
          {/*
          <figure>
            <img></img>
          </figure>
          */}
          <p>
            Jos tarvitset apua tietojen siirtämisessä, lue <strong><Link
            to="/instructions/uploaders">laitekohtaiset Latausohjeet</Link></strong>.
          </p>
        </section>
        <section>
          {/*
          <figure>
            <img></img>
          </figure>
          */}
        </section>
        <section>
          <form onSubmit={processForm}>
            <p>
              <strong>
                Kun olet saanut tiedot ladattua, voit tarkastella niitä Omatietovarannosta.
              </strong>
            </p>
            <div>
              <input
                id="uploaded"
                type="checkbox"
                name="uploaded"
                title="Valitse tämä, kun olet saanut siirrettyä tietoja Omatietovarantoon"
                checked={uploaded}
                onChange={(event) => setUploaded(event.target.checked)}
              />
              <label htmlFor="uploaded">Olen siirtänyt tietoja Omatietovarantoon</label>
            </div>
          <input
            type="submit"
            title="Siirry Sensotrend Dashboard -sovellukseen"
            disabled={!uploaded}
            value="Eteenpäin!"
          />
          </form>
        </section>
      </main>
    </Fragment>
  );
}

export default Upload;
