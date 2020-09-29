import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useHistory } from 'react-router-dom';

import PasswordEye from './PasswordEye';
import './form.css';
import { API, getJson, handleError, postRequestConfig } from './api';

function Register(props) {
  const history = useHistory();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(undefined);

  const [name, setName] = useState(props.name || '');
  const [nameHelpOpen, setNameHelpOpen] = useState(false);
  const [email, setEmail] = useState(props.email || '');
  const [emailValid, setEmailValid] = useState(undefined);
  const [emailHelpOpen, setEmailHelpOpen] = useState(false);
  const [password, setPassword] = useState(props.password || '');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [passwordValid, setPasswordValid] = useState(undefined);
  const [passwordHelpOpen, setPasswordHelpOpen] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [development, setDevelopment] = useState(false);

  const active = useRef(true);
  const nameRef = useRef(undefined);
  const emailRef = useRef(undefined);
  const passwordRef = useRef(undefined);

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
    return !!value.match(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+).([a-zA-Z]{2,5})$/);
  }

  useEffect(() => {
    return () => {
      active.current = false;
    } 
  }, []);

  function processForm(event) {
    event.preventDefault();
    if (processing) {
      return;
    }
    setProcessing(true);
    fetch(`${API}/signup/email`, {
      ...postRequestConfig,
      body: `name=${
        encodeURIComponent(name)
      }&address=${
        encodeURIComponent(email)
      }&password=${
        encodeURIComponent(password)
      }&marketing=${
        encodeURIComponent(marketing)
      }&development=${
        encodeURIComponent(development)
      }`,
    })
    .then(handleError)
    .then(() => {
      if (!active.current) {
        console.log('Unmounted');
        // We have been unmounted already
        return;
      }
      setProcessing(false);
      console.log('Redirecting!');
      history.push({ pathname: '/vahvistus', state: { email }});
    })
    .catch((error) => {
      if (!active.current) {
        // We have been unmounted already
        console.log('Unmounted');
        return;
      }
      console.log('Reporting error!');
      setError(error);
    });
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
                ref={nameRef}
                type="text"
                name="name"
                value={name}
                autoFocus
                required
                title="Käytämme nimeäsi sovellusten käyttöliittymän osana."
                onFocus={() => setNameHelpOpen(true)}
                onChange={(event) => setName(event.target.value)}
                onBlur={(event) => event.target.value && setNameHelpOpen(false)}
                placeholder=""
              />
              <label
                htmlFor="name"
                title="Käytämme nimeäsi sovellusten käyttöliittymän osana."
              >
                Nimi
              </label>
              <span className="focus-border"></span>
            </div>
            {/*
              <details open={nameHelpOpen} tabIndex="-1">
                <summary>Kerro nimesi</summary>
                <p>Käytämme nimeäsi sovellusten käyttöliittymän osana.</p>
              </details>
             */}
          </section>
          <section>
            <div>
              <input
                id="email"
                className={(email) ? 'has-content' : ''}
                ref={emailRef}
                type="email"
                name="email"
                pattern="^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$"
                value={email}
                required
                title="Käytämme sähökpostiosoitettasi vakavista vikatilanteista ilmoittamiseen sekä
                  kertoaksemme muutoksista käyttöehtoihin ja tietosuojalausekkeeseen.
                  Lisäksi kerromme niin halutessasi palvelun kehityksestä sekä mahdollisuuksista
                  osallistua kehitykseen."
                onFocus={() => setEmailHelpOpen(true)}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (emailValid === false) {
                    setEmailValid(validateEmail(event.target.value));
                  }
                }}
                onBlur={(event) => {
                  const valid = validateEmail(event.target.value);
                  setEmailValid(valid);
                  if (valid) {
                    setEmailHelpOpen(false);
                  }
                }}
                placeholder=""
              />
              <label
                htmlFor="email"
                title="Käytämme sähökpostiosoitettasi vakavista vikatilanteista ilmoittamiseen sekä
                  kertoaksemme muutoksista käyttöehtoihin ja tietosuojalausekkeeseen.
                  Lisäksi kerromme niin halutessasi palvelun kehityksestä sekä mahdollisuuksista
                  osallistua kehitykseen."
              >
                Sähköposti
              </label>
              <span className="focus-border"></span>
            </div>
            {/*
            <details open={emailHelpOpen} tabIndex="-1">
              <summary>Kerro sähköpostiosoitteesi</summary>
                <p>
                  Käytämme sähökpostiosoitettasi vakavista vikatilanteista ilmoittamiseen sekä
                  kertoaksemme muutoksista käyttöehtoihin ja tietosuojalausekkeeseen.
                </p>
                <p>
                  Lisäksi kerromme niin halutessasi palvelun kehityksestä sekä mahdollisuuksista
                  osallistua kehitykseen.
                </p>
              </details>
             */}
              {emailValid === false
              ? (<p className="error">
                Tarkista sähköpostiosoitteen kirjoitusasu.
              </p>)
              : undefined
              }
          </section>
          <section>
            <div>
              <PasswordEye visible={passwordVisible} setVisible={setPasswordVisible} />
              <input
                id="password"
                className={(password) ? 'has-content' : ''}
                ref={passwordRef}
                type={passwordVisible ? 'text' : 'password'}
                name="new-password"
                value={password}
                pattern=".{8,}"
                required
                title="Salasanassa on oltava vähintään 8 merkkiä."
                onFocus={() => setPasswordHelpOpen(true)}            
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (passwordValid === false) {
                    setPasswordValid(validatePassword(event.target.value));                    
                  }
                }}
                onBlur={(event) => {
                  const valid = validatePassword(event.target.value);
                  setPasswordValid(valid);
                  if (valid) {
                    setPasswordHelpOpen(false);
                  }
                }}
                placeholder=""
              />
              <label
                htmlFor="password"
                title="Luo uusi salasana tätä käyttäjätunnusta varten. Älä käytä sellaista
                salasanaa, jota käytät muihin palveluihin kirjautuessasi."
              >
                Salasana
              </label>
              <span className="focus-border"></span>
            </div>
            {/*
            <details open={passwordHelpOpen || passwordValid === false} tabIndex="-1">
              <summary>Valitse salasana</summary>
              <p>
                Luo uusi salasana tätä käyttäjätunnusta varten. Älä käytä sellaista salasanaa, jota
                käytät muihin palveluihin kirjautuessasi.
            </p>
              <p className={`validation ${passwordValid === false ? 'error' : ''}`}>
                Salasanassa täytyy olla vähintään 8 merkkiä.
              </p>
            </details>
            */}
              {passwordValid === false
              ? <p className="error">Salasanassa täytyy olla vähintään 8 merkkiä.</p>
              : undefined
              }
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
              <label htmlFor="development">
                Viestit mahdollisuuksista osallistua palvelun kehitykseen
              </label>
            </div>
          </section>
          <input
            type="submit"
            disabled={processing || !name || !validateEmail(email) || !validatePassword(password)}
            value="OK"
          />
        </form>
        { error
          ? <p className="error">{error.message || JSON.stringify(error)}</p>
          : undefined
        }
      </main>
    </Fragment>
  );
}

export default Register;
