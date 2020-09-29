import React, { Fragment } from 'react';

import CallToAction from './CallToAction';

function Verified() {

  return (
    <Fragment>
      <header>
        <h1>Vahvistettu!</h1>
      </header>
      <main>
        <p>Sähköpostiosoitteesi on vahvistettu.</p>
        <p>Voit nyt kirjautua sisään palveluun osoitteellasi ja salasanallasi.</p>
        <CallToAction action="/kirjaudu">
          Kirjaudu sisään!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Verified;
