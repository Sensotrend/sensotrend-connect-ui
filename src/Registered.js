import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

function Registered() {
  return (
    <Fragment>
      <header>
        <h1>Valmista tuli!</h1>
      </header>
      <main>
        <p>Käyttäjätunnuksesi on nyt rekisteröity!</p>
        <Link to="/omatietovaranto">
          <button>Eteenpäin!</button>
        </Link>
      </main>
    </Fragment>
  );
}

export default Registered;
