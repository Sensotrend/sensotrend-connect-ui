import { Link } from "react-router-dom";
import { useState } from "react";
import { API, checkForError } from "./api";

const AcceptToc = () => {
  const [clickedAccept, setClickedAccept] = useState(false);
  const [clickedTransfer, setClickedTransfer] = useState(false);
  const [submitContent, setSubmitContent] = useState('Hyväksy');
  const [error, setError] = useState(false);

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


  function clickAccept(e) {
    e.preventDefault();

    try {
      if (clickedAccept) {
        setClickedTransfer(true);
        fetch(`${API}/accepttoc`, getExtendedRequestConfig({
          params: {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: process.env.REACT_APP_VERSION,
          }
        }))
          .then(checkForError)
          .catch((e) => {
            console.error(e);
            setError(true);
          });

      } else {
        setClickedAccept(true);
        setSubmitContent('Siirrä');
        fetch(`${API}/transferdata`, getExtendedRequestConfig({
          params: {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: process.env.REACT_APP_VERSION,
          }
        }))
          .then(checkForError);
      }
    } catch (error) {
      console.error(e);
      setError(true);
    }
    console.log('submit');
  }
  const disabledStyle = { 'opacity': 0.5 };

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

      {error ?
        <div>Jokin meni pieleen. Koita myöhemmin uudestaan, tai ole meihin yhteydessä</div>
        :
        <form onSubmit={clickAccept}>
          <section style={clickedAccept ? disabledStyle : {}}>
            <div><strong>Painamalla tästä hyväksyn päivitetyt käyttöehdot</strong></div>
            <button disabled={clickedAccept} className="primary" type="submit">Hyväksy</button>
            <br />
            <section>Jos hyväksyt käyttöehdot, voit:
              <ul>
                <li>Jatkaa Sensotrendin palveluita aikaisempaan tapaan.</li>
                <li>Halutessasi ilmoittaa seuraavalla sivulla että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li>
                {/* <li>Ilmoittaa meille haluatko että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li> */}
              </ul>
            </section>
            <p>Mikäli et hyväksy uusia käyttöehtoja, voit myös poistaa käyttäjätilisi ja kaikki siihen liitetyt tiedot Sensotrendin palveluista <a href="https://sensotrend.com/dashboard/account">täältä</a></p>
          </section>
          {clickedAccept &&
            <div style={clickedTransfer ? disabledStyle : {}}>
              <p>Kiitos kun hyväksyit käyttöehdot! </p>
              <div className="happyEmoji">&#128522;</div>
              <p><strong>Jos haluat, että siirrämme nykyiset tietosi Omatietovarannosta uuteen palveluun, paina alla olevasta napista</strong></p>
              <button className="primary" type="submit">{submitContent}</button>
              <p>Kun olet painanut tästä, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat.</p>
            </div>
          }
          {clickedAccept && clickedTransfer &&
            <p><strong>Kaikki kunnossa, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat, ja ilmoitamme prosessin etenemisestä.</strong></p>
          }
        </form>
      }
    </div >
  );
};

export default AcceptToc;