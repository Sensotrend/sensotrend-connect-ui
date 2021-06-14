import React, { Fragment } from 'react';

import CallToAction from './CallToAction';
import { useTranslation } from 'react-i18next';

function Connected() {
  const { t } = useTranslation('translations');

  return (
    <Fragment>
      <header>
        <h1>{t('Connected!')}</h1>
      </header>
      <main>
        <p>Liitos Omatietovarantoon onnistui, hienoa!</p>
        <p>Voit nyt alkaa siirtämään tietoja tilillesi.</p>
        <CallToAction action="/devices">
          Jatketaan!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Connected;
