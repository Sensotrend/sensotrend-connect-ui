import React, { Fragment } from 'react';

function Uploaders() {
  return (
    <Fragment>
      <header>
        <h1>Liitetty!</h1>
      </header>
      <main>
        <p>Liitos Omatietovarantoon onnistui, hienoa!</p>
        <p>Voit nyt alkaa siirtämään tietoja tilillesi.</p>
        <Link to="/lataukset">
          <button>Jatketaan!</button>
        </Link>
      </main>
    </Fragment>
  );
}

export default Uploaders;
