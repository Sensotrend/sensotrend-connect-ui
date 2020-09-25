import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

function Connected() {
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

export default Connected;
