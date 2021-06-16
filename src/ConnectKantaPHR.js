import React, { Fragment, useContext } from 'react';
import { Redirect } from 'react-router-dom';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';
import { useTranslation } from 'react-i18next';

function ConnectKantaPHR() {
  const { t } = useTranslation('translations');

  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;

  // TODO: verify that the connection is valid.
  // If not, prompt for a new connection...
  if (user.services && user.services.some((s) => s.name === 'omakanta')) {
    // Already connected!
    return <Redirect to='/devices' />;
  }

  return (
    <Fragment>
      <header>
        <h1>{t('Kanta PHR')}</h1>
      </header>
      <main>
        {/* FIXME: is there a better/cleaner way to do this?
        Atm the link html-element is in the translations.json and dangerouslySetInnerHTML is needed because React also escapes the html syntax */}
        <p
          dangerouslySetInnerHTML={{
            __html: t('A part of Kanta services is Kanta PHR where you are able to store your wellbeing data.', {
              interpolation: { escapeValue: false },
            }),
          }}
        />
        <p>{t('It is an excellent place for all data needed in diabetes care')}</p>
        <p>{t('You can start using Kanta PHR in My Kanta service')}</p>
        <CallToAction action='/omakanta'>{t('Navigate to My Kanta!')}</CallToAction>
      </main>
    </Fragment>
  );
}

export default ConnectKantaPHR;
