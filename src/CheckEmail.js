import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Redirect, useHistory, useLocation } from 'react-router-dom';

import './form.css';

function CheckEmail() {
  const location = useLocation();
  const history = useHistory();

  const [processing, setProcessing] = useState(false);
  const [code, setCode] = useState('');

  const active = useRef(true);

  useEffect(() => {
    return () => {
      active.current = false;
    } 
  }, []);

  const { email } = location.state || {};
  if (!email) {
    return <Redirect to="/" />;
  }

  function processForm(event) {
    event.preventDefault();
    if (processing) {
      return;
    }
    setProcessing(true);
    window.setTimeout(() => {
      if (!active.current) {
        // We have been unmounted already
        return;
      }
      setProcessing(false);
      history.push('/valmis');
    }, 600);
  }

  return (
    <Fragment>
      <header>
        <h1>Tarkista sähköpostisi!</h1>
      </header>
      <main>
        <p>Lähetimme vahvistusviestin osoitteeseen {email}.</p>
        <p>
          Klikkaa viestissä olevaa linkkiä tai kopioi viestin sisältämä vahvistuskoodi tähän
          jatkaaksesi.
        </p>
        <form onSubmit={processForm}>
          <section>
            <div>
              <input
                id="code"
                className={(code) ? 'has-content' : ''}
                type="text"
                name="one-time-code"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder=""
              />
              <label htmlFor="code">Vahvistuskoodi</label>
              <span className="focus-border"></span>
            </div>
          </section>
          <input
            type="submit"
            disabled={processing || !code}
            value="OK"
          />
        </form>
      </main>
    </Fragment>
  );
}

export default CheckEmail;
