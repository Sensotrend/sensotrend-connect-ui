import React, { Fragment } from 'react';
import { Link, Redirect, useLocation } from 'react-router-dom';

function Uploaders() {
  const location = useLocation();
  const { state: devices } = location;

  if (!devices) {
    return <Redirect to="/downloads" />;
  }

  return (
    <Fragment>
      <header>
        <h1>Lataussovellukset</h1>
      </header>
      <main>
        <p>Valitsemillise laitteille sopivat seuraavat sovellukset:</p>
        <ul>
          {devices.map(device => (
            <li key={device.name}>{device.title}</li>
          ))}
        </ul>
        <p>
          Kun olet siirtänyt tietoja Omatietovarantoon, pääset tarkastelemaan niitä esimerkiksi
          Sensotrend Dashboard -sovelluksella.
        </p>
        <Link to="/dashboard">
          <button>Tarkastele tietoja!</button>
        </Link>
      </main>
    </Fragment>
  );
}

export default Uploaders;
