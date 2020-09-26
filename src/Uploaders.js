import React, { Fragment, useContext } from 'react';
import { Redirect } from 'react-router-dom';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';

function Uploaders() {
  const { userSettings } = useContext(UserSettingsContext);
  const { selectedDevices } = userSettings;

  if (!selectedDevices) {
    return <Redirect to="/lataukset" />;
  }

  return (
    <Fragment>
      <header>
        <h1>Lataussovellukset</h1>
      </header>
      <main>
        <p>Valitsemillesi laitteille sopivat seuraavat sovellukset:</p>
        <ul>
          {selectedDevices.map(device => (
            <li key={device.name}>{device.title}</li>
          ))}
        </ul>
        <p>
          Kun olet siirtänyt tietoja Omatietovarantoon, pääset tarkastelemaan niitä esimerkiksi
          Sensotrend Dashboard -sovelluksella.
        </p>
        <CallToAction action="/dashboard">
          Tarkastele tietoja!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Uploaders;
