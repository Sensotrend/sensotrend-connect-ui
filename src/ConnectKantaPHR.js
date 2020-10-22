import React, { Fragment, useContext } from 'react';
import { Link, Redirect } from 'react-router-dom';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';

function ConnectKantaPHR() {
  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;

  // TODO: verify that the connection is valid.
  // If not, prompt for a new connection...
  if (user.services && user.services.some(s => s.name === 'omakanta')) {
    console.log('Redirecting', { user });
    // Already connected!
    return (
      <Redirect to="/devices" />
    );
  } else {
    console.log('Not redirecting', { user, userSettings });
  }

  return (
    <Fragment>
      <header>
        <h1>Omatietovaranto</h1>
      </header>
      <main>
        <p>
          Kanta-palveluihin kuuluvaan <Link to="https://www.kanta.fi/web/guest/hyvinvointitiedot"
          target="_blank" rel="noopener noreferrer">Omatietovarantoon</Link> voit tallentaa omia
          hyvinvointitietojasi.
        </p>
        <p>
          Se on erinomainen paikka kaikille diabeteksen hoidossa tarvittaville tiedoille.
        </p>
        <p>
          Saat Omatietovarannon käyttöösi Omakanta-palvelussa.
        </p>
        <CallToAction action="/omakanta">
          Siirry Omakantaan!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default ConnectKantaPHR;
