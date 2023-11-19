import { useState } from 'react';
import { useHistory } from 'react-router-dom';

import {
  API, checkForError, dev, getExtendedRequestConfig,
} from './api';
import CallToAction from './CallToAction';
import LoadingSVG from './Loading';

function AcceptToc() {
  const history = useHistory();

  const [clickedAccept, setClickedAccept] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  function clickAccept(e) {
    e.preventDefault();
    setLoading(true);
    setClickedAccept(true);
    if (dev) {
      history.push('/transfer');
      return;
    }
    fetch(`${API}/user`, getExtendedRequestConfig({
      params: {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: { acceptedTerms: process.env.REACT_APP_VERSION },
      },
    }))
      .then(checkForError)
      .catch(() => {
        // eslint-disable-next-line no-console
        console.error(error);
        setError(true);
      })
      .finally(() => {
        history.push('/transfer');
      });
  }

  if (error) {
    return (
      <strong>
        Jokin meni pieleen. Koita myöhemmin uudestaan, tai ole meihin yhteydessä
        : <a href="mailto:info@sensotrend.com">info@sensotrend.com</a>
      </strong>
    );
  }
  if (loading) {
    return (
      <LoadingSVG />
    );
  }
  return (
    <form action={`${API}/user`} method="PUT">
      <input type="hidden" name="acceptedTerms" value={process.env.REACT_APP_VERSION} />
      <section className={clickedAccept ? 'disabled' : ''}>
        <h1>Päivitetyt käyttöehdot</h1>
        <ul>
          <li>
            Uusi tietosuojaseloste: <a target="_blank"
              href="/dashboard/privacy">https://sensotrend.com/dashboard/privacy</a>
          </li>
          <li>
            Uudet käyttöehdot: <a target="_blank"
              href="/dashboard/eula">https://sensotrend.com/dashboard/eula</a>
          </li>
        </ul>
        <p>
          Hyväksymällä uudet käyttöehdot varmistat, että palvelu pysyy käytettävissäsi myös
          jatkossa.
        </p>
        <p>
          Lisäksi saat mahdollisuuden kopioida Omatietovarantoon jo tallennetut tiedot Sensotrendin
          palveluun, jotta ne säilyvät käytössäsi etkä menetä tietoja.
        </p>
        <CallToAction
          disabled={loading || clickedAccept}
          action="/transfer"
          onClick={clickAccept}
        >
          Hyväksy!
        </CallToAction>
        <p>
          Mikäli et hyväksy uusia käyttöehtoja, voit halutessasi myös poistaa käyttäjätilisi ja
          siihen liitetyt tiedot Sensotrendin palveluista <a
          href="/dashboard/account#remove">Dashboard-sovelluksessa</a>.
        </p>
      </section>
    </form>
  );
}

export default AcceptToc;
