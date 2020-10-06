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
          <CallToAction action="/omatietovaranto">
            Aloitetaan!
          </CallToAction>
        </section>
      </main>
    </Fragment>
  );
}

export default Welcome;
