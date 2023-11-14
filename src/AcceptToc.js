import { Link } from "react-router-dom";
import { useState } from "react";
import { API, checkForError } from "./api";
import LoadingSVG from "./Loading";

const AcceptToc = () => {
  const [clickedAccept, setClickedAccept] = useState(false);
  const [clickedTransfer, setClickedTransfer] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const isLocalhost = origin.match(/^https?:\/\/localhost/);

  const defaultRequestConfig = Object.freeze({
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: isLocalhost ? 'include' : 'same-origin',
    mode: isLocalhost ? 'cors' : 'same-origin',
    cache: 'default',
  });

  const getExtendedRequestConfig = ({ params }) => {
    const config = { ...defaultRequestConfig };
    if (params.method) {
      config.method = params.method;
    }
    if (params.headers) {
      // Make a copy we can safely edit
      config.headers = { ...params.headers };
      Object.keys(params.headers).forEach((key) => {
        const value = params.headers[key];
        if (value === null) {
          delete config.headers[key];
        } else {
          config.headers[key] = value;
        }
      });
    }
    if (config.headers['Content-Type']
      && config.headers['Content-Type'].indexOf('application/json') >= 0
      && params.body) {
      config.body = JSON.stringify(params.body);
    } else {
      config.body = params.body;
    }
    return config;
  };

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
      });
  }
  function clickAccept(e) {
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
      });

  }
  const disabledStyle = { 'opacity': 0.5 };

  const AcceptForm = () => {
    if (error) {
      return (
        <strong>Jokin meni pieleen. Koita myöhemmin uudestaan, tai ole meihin yhteydessä: <a href="mailto:info@sensotrend.com">info@sensotrend.com</a></strong>
      );
    }
    if (loading) {
      return (
        <LoadingSVG />
      );
    }
    return (

      <form>
        <section style={clickedAccept ? disabledStyle : {}}>
          <p><strong>Painamalla tästä hyväksyn päivitetyt käyttöehdot</strong></p>
          <button disabled={clickedAccept} className="primary" onClick={clickAccept}>Hyväksy</button>
          <br />
          <h2>Jos hyväksyt käyttöehdot, voit:</h2>
          <ul>
            <li>Jatkaa Sensotrendin palveluita aikaisempaan tapaan.</li>
            <li>Halutessasi ilmoittaa seuraavaksi että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li>
            {/* <li>Ilmoittaa meille haluatko että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li> */}
          </ul>
          <p>Mikäli et hyväksy uusia käyttöehtoja, voit myös poistaa käyttäjätilisi ja kaikki siihen liitetyt tiedot Sensotrendin palveluista <a href="https://sensotrend.com/dashboard/account">täältä</a></p>
        </section>
        {clickedAccept &&
          <div style={clickedTransfer ? disabledStyle : {}}>
            <p>Kiitos kun hyväksyit käyttöehdot! </p>
            <div className="happyWrapper">
              <div className="happyEmoji">&#128522;</div>
              {/* <div className="speech-bubble"><p><strong>Jee!</strong></p></div> */}
            </div>
            <p><strong>Jos haluat, että siirrämme nykyiset tietosi Omatietovarannosta uuteen palveluun, paina alla olevasta napista</strong></p>
            <button disabled={clickedTransfer} className="primary" onClick={clickTransfer}>Siirrä</button>
            <p>Kun olet painanut tästä, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat.</p>
          </div>
        }
        {clickedAccept && clickedTransfer &&
          <p><strong>Kaikki kunnossa, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat, ja ilmoitamme prosessin etenemisestä.</strong></p>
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