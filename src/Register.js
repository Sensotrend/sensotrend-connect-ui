import React, { Fragment, useEffect, useRef, useState } from 'react';

import './form.css';

function Register(props) {
  const [processing, setProcessing] = useState(false);

  const [name, setName] = useState(props.name || '');
  const [email, setEmail] = useState(props.email || '');
  const [emailValid, setEmailValid] = useState(undefined);
  const [password, setPassword] = useState(props.password || '');
  const [passwordValid, setPasswordValid] = useState(undefined);
  const [marketing, setMarketing] = useState(false);
  const [development, setDevelopment] = useState(false);

  function validatePassword(value) {
    if (!value) {
      return undefined;
    }
    return value.length >= 8;
  }
  
  function validateEmail(value) {
    if (!value) {
      return undefined;
    }
    console.log('Validating email...');
    return !!value.match(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/);
  }
  
  /*
  useEffect(() => {
    validateEmail(email);
    validatePassword(password);
  }, [props.email, props.password]);
  */

  function processForm(event) {
    event.preventDefault();
    if (processing) {
      return;
    }
    setProcessing(true);
  }

  return (
    <Fragment>
      <header>
        <h1>Luo itsellesi käyttäjätunnus!</h1>
      </header>
      <main>
        <form onSubmit={processForm}>
          <section>
            <div>
              <input
                id="name"
                className={(name) ? 'has-content' : ''}
                type="text"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder=""
              />
              <label htmlFor="name">Nimi</label>
              <span className="focus-border"></span>
            </div>
            <details>
              <summary>Kerro nimesi</summary>
                Käytämme nimeäsi sovellusten käyttöliittymän osana.
              </details>
          </section>
          <section>
            <div>
              <input
                id="email"
                className={(email) ? 'has-content' : ''}
                type="email"
                name="email"
                pattern="^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                onBlur={(event) => setEmailValid(validateEmail(event.target.value))}
                placeholder=""
              />
              <label htmlFor="email">Sähköposti</label>
              <span className="focus-border"></span>
            </div>
            <details>
              <summary>Kerro sähköpostiosoitteesi</summary>
                Käytämme sähökpostiosoitettasi vakavista vikatilanteista imoittamiseen sekä
                kertoaksemme muutoksista käyttöehtoihin ja tietosuojalausekkeeseen. Lisäksi
                kerromme niin halutessasi palvelun kehityksestä sekä mahdollisuuksista osallistua
                kehitykseen.
              </details>
              {emailValid === false
              ? (<p className="error">
                Tarkista sähköpostiosoitteen kirjoitusasu
              </p>)
              : undefined
              }
          </section>
          <section>
            <div>
              <input
                id="password"
                className={(password) ? 'has-content' : ''}
                type="password"
                name="password"
                value={password}
                pattern=".{8,}"
                title="Salasanassa on oltava vähintään 8 merkkiä."                
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (passwordValid === false) {
                    setPasswordValid(validatePassword(event.target.value));                    
                  }
                }}
                onBlur={(event) => setPasswordValid(validatePassword(event.target.value))}
                placeholder=""
              />
              <label htmlFor="password">Salasana</label>
              <span className="focus-border"></span>
            </div>
            <details open={passwordValid === false}>
              <summary>Valitse salasana</summary>
              <p>
                Luo uusi salasana tätä käyttäjätunnusta varten. Älä käytä sellaista salasanaa, jota
                käytät muihin palveluihin kirjautuessasi. <span className={`validation ${
                passwordValid === false ? 'error' : ''}`}>Salasanassa täytyy olla vähintään 8 merkkiä.</span>
              </p>
            </details>
          </section>
          <section>
            <div>
              <input
                id="marketing"
                type="checkbox"
                name="marketing"
                checked={marketing}
                onChange={(event) => setMarketing(event.target.checked)}
              />
              <label htmlFor="marketing">Viestit palvelun kehittymisestä</label>
            </div>
          </section>
          <section>
            <div>
              <input
                id="development"
                type="checkbox"
                name="development"
                checked={development}
                onChange={(event) => setDevelopment(event.target.checked)}
              />
              <label htmlFor="development">Viestit mahdollisuuksista osallistua palvelun kehitykseen</label>
            </div>
          </section>
          <input type="submit" disabled={!name || !validateEmail(email) || !validatePassword(password)} value="OK" />
        </form>
      </main>
    </Fragment>
  );
}

export default Register;
