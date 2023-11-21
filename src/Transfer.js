import { useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';

import {
  API, checkForError, defaultRequestConfig, dev, getExtendedRequestConfig,
} from './api';
import CallToAction from './CallToAction';
import LoadingSVG from './Loading';
import { requestedLanguage } from './i18n';
import UserSettingsContext from './UserSettingsContext';

function Transfer() {
  const history = useHistory();

  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;

  const [clickedTransfer, setClickedTransfer] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [omatietovarantoInServices, setOmatietovarantoInServices] = useState(false);
  const [omatietovarantoAuthorized, setOmatietovarantoAuthorized] = useState(false);

  useEffect(() => {
    if (user.services?.some((s) => s.name === 'omakanta')) {
      setOmatietovarantoInServices(true);
    }
  }, [user.services]);

  useEffect(() => {
    const observationUrl = `${API}/omakanta/Observation?_count=1`;
    fetch(observationUrl, defaultRequestConfig)
      .then(checkForError)
      .then(() => {
        setOmatietovarantoAuthorized(true);
      })
      .catch(() => {
        setOmatietovarantoAuthorized(false);
      })
      .then(() => {
        setLoading(false);
      });
  }, [setLoading, setOmatietovarantoAuthorized]);

  function clickTransfer(e) {
    e.preventDefault();
    setLoading(true);
    setClickedTransfer(true);
    if (dev) {
      history.push('/ready');
      return;
    }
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
      .then(() => fetch(`${API}/logout`, defaultRequestConfig))
      .then(checkForError)
      .catch(() => {
        // eslint-disable-next-line no-console
        console.error(error);
        setError(true);
      })
      .finally(() => {
        history.push('/ready');
      });
  }

  const TransferData = () => (
    <>
      <p><strong>
        Jos haluat, että Omatietovarantoon jo tallentuneet tiedot ovat jatkossakin
        käytettävissäsi, merkitse tietosi kopioitaviksi Omatietovarannosta.
      </strong></p>
      <CallToAction action="/ready" onClick={clickTransfer}>Kopioi!</CallToAction>
      <p>
        Kun merkitset tietosi kopioitaviksi, käynnistämme tietojen siirron Omatietovarannosta
        tilillesi Sensotrendin palveluun. Tiedot jäävät myös Omatietovarantoon.
      </p>
      <p>
        Pyrimme kopioimaan viimeisetkin tiedot mahdollisimman lähellä yhteyksien katkeamista,
        jotta mahdollisimman suuri osa Omatietovarantoon tallennetuista tiedoista pysyisi
        käytettävissäsi.
      </p>
    </>
  );

  const RefreshOmakanta = () => (
    <>
      <p>
        Käyttäjätilisi yhteys Omatietovarantoon ei näytä olevan aktiivinen. Liitä
        Omatietovaranto uudelleen tietolähteeksi.
      </p>
      <a
        className="button primary btn"
        disabled={loading || clickedTransfer}
        href={`${API}/authenticate/omakanta?${
          requestedLanguage ? `l=${requestedLanguage}&` : ''
        }redirect=${
          encodeURIComponent(`${
            document.location.href
          }${
            requestedLanguage ? `?l=${requestedLanguage}` : ''
          }`)}`
        }
        onClick={dev && ((e) => {
          e.preventDefault();
          setOmatietovarantoInServices(true);
          setOmatietovarantoAuthorized(true);
        })}
      >
        Liitä!
      </a>
    </>
  );

  const Error = () => (
    <strong>
      Jokin meni pieleen. Koita myöhemmin uudestaan, tai ole meihin yhteydessä
      : <a href="mailto:info@sensotrend.com">info@sensotrend.com</a>
    </strong>
  );

  return (
    <section id="transfer">
      <h1>Tietojen kopiointi</h1>
      { (loading || clickedTransfer || !user) && <LoadingSVG /> }
      {
        !loading && (!omatietovarantoInServices || !omatietovarantoAuthorized)
        && <RefreshOmakanta />
      }
      { !loading && omatietovarantoInServices && omatietovarantoAuthorized && <TransferData /> }
      { error && <Error />}
    </section>
  );
}

export default Transfer;
