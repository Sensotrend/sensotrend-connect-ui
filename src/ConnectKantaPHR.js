import React from 'react';
// import React, { Fragment, useContext } from 'react';
import { Redirect } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';

// import CallToAction from './CallToAction';
// import UserSettingsContext from './UserSettingsContext';

function ConnectKantaPHR() {
  // SKIP OMAKANTA ALTOGETHER
  return <Redirect to="/devices" />;

  /*
  const { t } = useTranslation('translations');

  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;

  // TODO: verify that the connection is valid.
  // If not, prompt for a new connection...
  if (user.services && user.services.some((s) => s.name === 'omakanta')) {
    // Already connected!
    return <Redirect to="/devices" />;
  }

  return (
    <Fragment>
      <header>
        <h1>{t('Kanta PHR')}</h1>
      </header>
      <main>
        <p>
          {`${t('A part of Kanta services is')} `}
          <a href={t('Link-KantaPHR')} target="_blank" rel="noopener noreferrer">
            {t('To Kanta PHR')}
          </a>
          {` ${t('where you are able to store your wellbeing information')}`}
        </p>
        <p>{t('It is an excellent place for all data needed in diabetes care')}</p>
        <p>{t('You can start using Kanta PHR in My Kanta service')}</p>
        <CallToAction action="/omakanta">{t('Navigate to My Kanta!')}</CallToAction>
      </main>
    </Fragment>
  );
  */
}

export default ConnectKantaPHR;
