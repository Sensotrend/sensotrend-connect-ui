import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

import PasswordEye from './PasswordEye';
import { API, defaultRequestConfig } from './api';
import './form.css';

function EmailSignIn() {
  const history = useHistory();
  const location = useLocation();

  const [processing, setProcessing] = useState(false);

  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(undefined);
  const [emailHelpOpen, setEmailHelpOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [passwordValid, setPasswordValid] = useState(undefined);
  const [passwordHelpOpen, setPasswordHelpOpen] = useState(false);

  const active = useRef(true);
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
    emailRef.current.focus();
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
    const emailSignInURL = `${API}/signin/email?email=${email}&password=${password}`
    fetch(emailSignInURL, defaultRequestConfig)
      .then((signinResponse) => {
        if (!active.current) {
          // We have been unmounted already
          return;
        }
        console.log('Signed in!', signinResponse);
        history.push({ pathname: (location.state && location.state.redirect) || '/asetukset', state: { email } });
      })
      .catch((error) => {
        if (!active.current) {
          // We have been unmounted already
          return;
        }
        console.error(error);
        setProcessing(false);
      });
  }

  return (
    <Fragment>
      <header>
        <h1>Kirjaudu sisään!</h1>
      </header>
      <main>
        <form onSubmit={processForm}>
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
              <label htmlFor="email">Sähköposti</label>
              <span className="focus-border"></span>
            </div>
            <details open={emailHelpOpen} tabIndex="-1">
              <summary>Kirjoita sähköpostiosoitteesi</summary>
              {emailValid === false
                ? (<p className="error">
                  Tarkista sähköpostiosoitteen kirjoitusasu.
                </p>)
                : undefined
              }
            </details>
          </section>
          <section>
            <div>
              <PasswordEye visible={passwordVisible} setVisible={setPasswordVisible} />
              <input
                id="password"
                className={(password) ? 'has-content' : ''}
                ref={passwordRef}
                type={passwordVisible ? 'text' : 'password'}
                name="current-password"
                value={password}
                pattern=".{8,}"
                title="Salasana on vähintään 8 merkin pituinen."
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
              <label htmlFor="password">Salasana</label>
              <span className="focus-border"></span>
            </div>
            <details open={passwordHelpOpen || passwordValid === false} tabIndex="-1">
              <summary>Kirjoita salasanasi</summary>
              <p className={`validation ${passwordValid === false ? 'error' : ''}`}>
                Salasana on vähintään 8 merkin pituinen.
              </p>
            </details>
          </section>
          <input
            type="submit"
            disabled={processing || !validateEmail(email) || !validatePassword(password)}
            value="OK"
          />
        </form>
      </main>
    </Fragment>
  );
}

export default EmailSignIn;
