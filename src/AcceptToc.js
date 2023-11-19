import { Link } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  API, Api, checkForError, defaultRequestConfig, getExtendedRequestConfig,
} from './api';
import LoadingSVG from './Loading';
import UserSettingsContext from './UserSettingsContext';

const AcceptToc = () => {
  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;
  const { t } = useTranslation('');

  const [clickedAccept, setClickedAccept] = useState(false);
  const [clickedTransfer, setClickedTransfer] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [omatietovarantoInServices, setOmatietovarantoInServices] = useState(false);
  const [omatietovarantoAuthorized, setOmatietovarantoAuthorized] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (user.services && user.services.some((s) => s.name === 'omakanta')) {
      setOmatietovarantoInServices(true);
    }
    if (params.has('acceptedtoc')) {
      setClickedAccept(true);
      checkOmakantaConnection();
    }
  }, [user.services]);

  function checkOmakantaConnection() {
    const observationUrl = `${API}/omakanta/Observation?_count=1`;
    fetch(observationUrl, defaultRequestConfig)
      .then(checkForError)
      .then(() => {
        setOmatietovarantoAuthorized(true);
      })
      .catch(() => {
        setOmatietovarantoAuthorized(false);
      });
  }

  function clickTransfer() {
    setLoading(true);
    setClickedTransfer(true);
    fetch(`${API}/user`, getExtendedRequestConfig({
      params: {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: { dataTransferPreferred: true },
      },
    }))
      .then(checkForError)
      .catch(() => {
        // eslint-disable-next-line no-console
        console.error(error);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
        const section = document.getElementById('clickedTransferSection');
        if (!error && section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      });
  }
  function clickAccept(e) {
    checkOmakantaConnection();
    e.preventDefault();
    setLoading(true);
    setClickedAccept(true);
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
        setLoading(false);
        const section = document.getElementById('clickedAcceptSection');
        if (!error && section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      });
  }

  const TransferData = () => {
    if (!omatietovarantoInServices) {
      return (
      <>
        <p>Omatietovarantoon ei löytynyt linkitystä, jos kuitenkin sinulla on siellä tietoja,
          joita haluat käyttää Sensotrendin palvelussa, yhdistä se tästä
        </p>
        <button className="primary"><a className="buttonLink" href={`${Api}/authenticate/omakanta?redirect=${encodeURIComponent(`${document.location.href}?acceptedtoc`)
        }`}>Yhdistä</a></button>
      </>
      );
    }
    if (omatietovarantoAuthorized && omatietovarantoInServices) {
      return (
        <>
          <p><strong>
            Jos haluat, että siirrämme nykyiset tietosi Omatietovarannosta uuteen palveluun,
            paina alla olevasta napista
          </strong></p>
          <button disabled={clickedTransfer} className="primary" onClick={clickTransfer}>Siirrä</button>
          <p>
            Kun olet painanut tästä, pyrimme siirtämään tietosi Omatietovarannosta ennen
            kuin yhteydet sinne katkeavat.
          </p>
        </>
      );
    }
    return (
        <>
          <p>Omatietovarannon linkitys on vanhentunut, yhdistä se uudelleen</p>
          <button className="primary"><a className="buttonLink" href={`${Api}/authenticate/omakanta?redirect=${encodeURIComponent(`${document.location.href}?acceptedtoc`)
          }`}>Yhdistä</a></button>
        </>
    );
  };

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
    <form>
      <section className={clickedAccept ? 'disabled' : ''}>
        <h1>Päivitetyt käyttöehdot</h1>
        <h2><strong>Painamalla tästä hyväksyn päivitetyt käyttöehdot</strong></h2>
        <ul>
          <li>
            Uusi tietosuojaseloste: <a
              href="https://sensotrend.com/dashboard/privacy">https://sensotrend.com/dashboard/privacy</a>
          </li>
          <li>
            Uudet käyttöehdot: <a
              href="https://sensotrend.com/dashboard/eula">https://sensotrend.com/dashboard/eula</a>
          </li>
        </ul>
        <button disabled={clickedAccept} className="primary" onClick={clickAccept}>Hyväksy</button>
        <br />
        <h2>Jos hyväksyt käyttöehdot, voit:</h2>
        <ul>
          <li>Jatkaa Sensotrendin palveluita aikaisempaan tapaan.</li>
          <li>
            Halutessasi ilmoittaa seuraavaksi että siirrämme olemassaolevat tietosi
            Omatietovarannosta Sensotrendin palveluun
          </li>
        </ul>
        <p>
          Mikäli et hyväksy uusia käyttöehtoja, voit myös poistaa käyttäjätilisi ja kaikki
          siihen liitetyt tiedot Sensotrendin palveluista <a href="https://sensotrend.com/dashboard/account">täältä</a>.
        </p>
      </section>
      {clickedAccept
        && <section id="clickedAcceptSection" className={clickedTransfer ? 'disabled' : ''}>
          <p>Kiitos kun hyväksyit käyttöehdot! </p>
          <div className="happyWrapper">
            <div className="happyEmoji">&#128522;</div>
            <div className="bubble">
              <div className="speech-bubble"><p><strong>Jee!</strong></p></div>
              <div className="triLeft"></div>
            </div>
          </div>
          <TransferData />
        </section>
      }
      {clickedAccept && (clickedTransfer)
        && <section id="clickedTransferSection">
          <p><strong>Kaikki kunnossa, pyrimme siirtämään tietosi Omatietovarannosta ennen
            kuin yhteydet sinne katkeavat, ja ilmoitamme prosessin etenemisestä.
          </strong></p>
          <p>Jos haluat ladata kaikki tietosi Omatietovarannosta omalle laitteellesi, voit tehdä
            sen Sensotrendin <a href="https://sensotrend.com/dashboard/sharing">dashboardissa</a>
          </p>
        </section>
      }
    </form>
  );
};

export default AcceptToc;
