import React, { Fragment } from 'react';

import CallToAction from './CallToAction';

function Welcome() {
  return (
    <Fragment>
      <header>
        <h1>Tervetuloa!</h1>
      </header>
      <main>
        <section>
          <h2>Onko sinulla jo Sensotrendin käyttäjätunnus?</h2>
          <CallToAction action="/kirjaudu">
            Kirjaudu sisään!
          </CallToAction>
        </section>
        <section>
          <h2>Jos sinulla ei vielä ole käyttäjätunnusta</h2>
          <CallToAction action="/tiedot">
            Rekisteröidy!
          </CallToAction>
        </section>
      </main>
    </Fragment>
  );
}

export default Welcome;
