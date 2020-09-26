import React, { Fragment } from 'react';

import CallToAction from './CallToAction';

function Connected() {
  return (
    <Fragment>
      <header>
        <h1>Liitetty!</h1>
      </header>
      <main>
        <p>Liitos Omatietovarantoon onnistui, hienoa!</p>
        <p>Voit nyt alkaa siirtämään tietoja tilillesi.</p>
        <CallToAction action="/lataukset">
          Jatketaan!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Connected;
