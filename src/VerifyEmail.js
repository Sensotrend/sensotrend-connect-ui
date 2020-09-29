import React, { Fragment, useContext, useEffect, useState } from 'react';
import { Redirect } from 'react-router-dom';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';

const [processing, ready, error] = ['processing', 'ready', 'error'];

function VerifyEmail() {
  const [state, setState] = useState(processing);

  const { userSettings, setUserSettings } = useContext(UserSettingsContext);
  const { emailVerificationToken } = userSettings;

  useEffect(() => {
    if (emailVerificationToken != null) {
      setState(ready);
    } else {
      setState(error);
    }
  }, [emailVerificationToken]);

  switch (state) {
    case processing: return <div />;
    case ready: return <Redirect to="/valmis" />;
    case error:
    default:
  }
  // Else return an error view
  return (
    <Fragment>
      <header>
        <h1>Virhe!</h1>
      </header>
      <main>
        <p>Sähköpostisi vahvistaminen epäonnistui.</p>
        <CallToAction action="/">
          Eteenpäin!
        </CallToAction>
      </main>
    </Fragment>

  );
}

export default VerifyEmail;
