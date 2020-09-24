import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

function Welcome() {
  return (
    <Fragment>
      <header>
        <h1>Tervetuloa!</h1>
      </header>
      <main>
        <section>
          <h2>Onko sinulla jo Sensotrendin käyttäjätunnus?</h2>
          <Link to="/dashboard">
            <button>Kirjaudu sisään!</button>
          </Link>
        </section>
        <section>
          <h2>Jos sinulla ei vielä ole käyttäjätunnusta</h2>
          <Link to="/register">
            <button>Rekisteröidy!</button>
          </Link>
        </section>
      </main>
    </Fragment>
  );
}

export default Welcome;
