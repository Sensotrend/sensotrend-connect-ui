import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { API, checkForError, defaultRequestConfig, getExtendedRequestConfig } from "./api";
import LoadingSVG from "./Loading";
import UserSettingsContext from './UserSettingsContext';

const AcceptToc = () => {
  const { userSettings } = useContext(UserSettingsContext);
  const { user = {} } = userSettings;

  const [clickedAccept, setClickedAccept] = useState(false);
  const [clickedTransfer, setClickedTransfer] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [omatietovarantoInServices, setOmatietovarantoInServices] = useState(false);
  const [omatietovarantoAuthorized, setOmatietovarantoAuthorized] = useState(false);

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
        body: { 'dataTransferPreferred': true },
      }
    }))
      .then(checkForError)
      .catch((e) => {
        console.error(e);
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
        body: { 'acceptedTerms': process.env.REACT_APP_VERSION },
      }
    }))
      .then(checkForError)
      .catch((e) => {
        console.error(e);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
        const section = document.getElementById('clickedAcceptSection');
        if (!error && section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
        if (user.services && user.services.some(s => s.name === 'omakanta')) {
          setOmatietovarantoInServices(true);
        }
      });
  }

  const TransferData = () => {
    if (!omatietovarantoInServices) return (<></>);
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
    } else {
      return (
        <>
          <p>Omatietovarannon linkitys on vanhentunut, yhdistä se uudelleen</p>
          <button className="primary"
          >
            <a className="buttonLink" href="https://sensotrend.com/dashboard/sources/">Yhdistä</a>
          </button>
        </>
      );
    }
  };

  const AcceptForm = () => {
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
          <p><strong>Painamalla tästä hyväksyn päivitetyt käyttöehdot</strong></p>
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
        {clickedAccept &&
          <section id="clickedAcceptSection" className={clickedTransfer ? 'disabled' : ''}>
            <p>Kiitos kun hyväksyit käyttöehdot! </p>
            <div className="happyWrapper">
              <div className="happyEmoji">&#128522;</div>
              <div className="bubble">
                <div className="speech-bubble"><p><strong>Jee!</strong></p></div>
                <div class="triLeft"></div>
              </div>
            </div>
            <TransferData />
          </section>
        }
        {clickedAccept && (clickedTransfer) &&
          <section id="clickedTransferSection">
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

  return (
    <div>
      <h1>Päivitetyt käyttöehdot</h1>
      <p>
        Omatietovarannon käyttö osana Sensotrendin palveluita päättyy ja 1.12.2023 alkaen tallennamme tietosi omalle palvelimelleen.
        Hyväksymällä uudet käyttöehdot, pystyt jatkamaan Sensotrendin palveluita.
        Omatietovarannosta ei poisteta tietojasi tämän muutoksen yhteydessä.
        Kokonaisuudessaan löydät uudet käyttöehdot <a href="https://dev.sensotrend.fi/dashboard/eula">täältä</a>.
      </p>
      <p>
        Tulemme jatkossakin kunnioittamaan kansalaisen oikeuksia käsitellessämme terveys- ja hyvinvointitietoja.
        Panostamme vahvasti tietoturvaan ja -suojaan.
        Kaikki tulevaisuudessa eri pilvipalveluihin (kuten Google Fit, Dropbox, Wellmo jne.) tallennetut tiedot pysyvät kyseisissä palveluissa.
        Tarvittaessa haemme näitä tietoja omaan palveluumme esimerkiksi visualisointeja varten.
      </p>
      <p>
        Jatkossa Sensotrend Uploader -sovelluksella ladatut tiedot tallentuvat Sensotrendin palveluun,
        kun kyse on tähän mennessä ladatuista omatietovarantoon tallennetuista tiedoista.
      </p>
      <p>
        Lisää tietoa muutokseen johtaneista syistä löydät <Link to="/goodbye">täältä</Link>
      </p>
      <AcceptForm />
    </div >
  );
};

export default AcceptToc;