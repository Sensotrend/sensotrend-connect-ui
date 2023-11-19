import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  API, checkForError, defaultRequestConfig, getExtendedRequestConfig,
} from './api';
import LoadingSVG from './Loading';
import UserSettingsContext from './UserSettingsContext';
import CallToAction from './CallToAction';

const SetTransferPreference = () => {
  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;
  const { t } = useTranslation('');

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

  const TransferData = (
    <>
      <p><strong>
        Jos haluat, että Omatietovarantoon jo tallentuneet tiedot ovat jatkossakin
        käytettävissäsi, merkitse tietosi kopioitaviksi Omatietovarannosta.
      </strong></p>
      <CallToAction to="/transferOK" onClick={clickTransfer}>Kopioi</CallToAction>
      <details>
        <summary>Lisätietoa</summary>
        <p>
          Kun merkitset tietosi kopioitaviksi, 
        </p>
        <p>
          Pyrimme kopioimaan viimeisetkin tiedot mahdollisimman lähellä yhteyksien katkeamista,
          jotta mahdollisimman suuri osa Omatietovarantoon tallennetuista tiedoista pysyisi
          käytettävissäsi.
        </p>
      </details>
    </>
  );

  const RefreshOmakanta = (
    <>
      <p>
        Käyttäjätilisi yhteys Omatietovarantoon ei näytä olevan aktiivinen. Liitä
        Omatietovaranto uudelleen tietolähteeksi.
      </p>
      <CallToAction
        to={`${API}/authenticate/omakanta?redirect=${
          encodeURIComponent(`${document.location.href}?acceptedtoc`)}`
        }
      >Liitä!</CallToAction>
    </>
  );

  const Error = (
    <strong>
      Jokin meni pieleen. Koita myöhemmin uudestaan, tai ole meihin yhteydessä
      : <a href="mailto:info@sensotrend.com">info@sensotrend.com</a>
    </strong>
  );

  return (
    <section id="transfer">
      <h1>Tietojen kopiointi</h1>
      { loading && <LoadingSVG /> }
      { (!omatietovarantoInServices || !omatietovarantoAuthorized) && <RefreshOmakanta /> }
      { omatietovarantoInServices && omatietovarantoAuthorized && <TransferData /> }
    </section>
  );
};

export default SetTransferPreference;
