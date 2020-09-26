import React, { Fragment } from 'react';

import CallToAction from './CallToAction';

function Registered() {

  return (
    <Fragment>
      <header>
        <h1>Valmista tuli!</h1>
      </header>
      <main>
        <p>Käyttäjätunnuksesi on nyt rekisteröity.</p>
        <CallToAction action="/omatietovaranto">
          Eteenpäin!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Registered;
