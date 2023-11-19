import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import CallToAction from './CallToAction';

function GoodBye2() {
  const { t } = useTranslation('');
  return (
    <Fragment>
      <main id='privacy' className="textPage">

      <h1>
          {t('Data transfer between Sensotrend services and Omatietovaranto will end on 30.11.2023')}
        </h1>
        <small>{t('We will update this page as the case progresses.')}</small>
        <hr/>
        <p>
          <small>
            <strong>Päivitetty diabetesviikolla 17.11.2023</strong>
          </small>
        </p>
        <p>
          {t('The transfer of data between Sensotrend services and Omatietovaranto will end on 30.11.2023.')}
        </p>
      <h2>Päivitetyt käyttöehdot</h2>
      <p>
        Omatietovarannon käyttö osana Sensotrendin palveluita päättyy ja 1.12.2023 alkaen
        tallennamme tietosi omalle palvelimelleen. Hyväksymällä uudet käyttöehdot, pystyt jatkamaan
        Sensotrendin palveluita. Omatietovarannosta ei poisteta tietojasi tämän muutoksen
        yhteydessä. Kokonaisuudessaan löydät uudet käyttöehdot <a
        href="https://sensotrend.com/dashboard/eula">täältä</a>.
      </p>
      <p>
        Tulemme jatkossakin kunnioittamaan kansalaisen oikeuksia käsitellessämme terveys- ja
        hyvinvointitietoja. Panostamme vahvasti tietoturvaan ja -suojaan. Kaikki tulevaisuudessa
        eri pilvipalveluihin (kuten Google Fit, Dropbox, Wellmo jne.) tallennetut tiedot pysyvät
        kyseisissä palveluissa. Tarvittaessa haemme näitä tietoja omaan palveluumme esimerkiksi
        visualisointeja varten.
      </p>
      <p>
        Jatkossa Sensotrend Uploader -sovelluksella ladatut tiedot tallentuvat Sensotrendin
        palveluun, kun kyse on tähän mennessä ladatuista omatietovarantoon tallennetuista
        tiedoista.
      </p>
      <p>Kirjaudu sisään ja hyväksy käyttöehdot: </p>
      <CallToAction action={'/terms'}>Siirry hyväksymään</CallToAction>

      <p>
        Aikaisemman viestin aiheesta löydät <Link to="/goodbye-1">täältä</Link>
      </p>
        <p>
          {t('We welcome any thoughts and concerns you may have about this change. Please contact us at')} <a
          href="mailto:info@sensotrend.com">info@sensotrend.com</a>.
        </p>
        <p className="signature">
          {t('Best regards')}<br/>
          <i>- {t('The Sensotrend team')}</i>
        </p>
        <h3 id="more-info">{t('For more information:')}</h3>
        <ul>
        <li>
            Uusi tietosuojaseloste: <a
            href="https://sensotrend.com/dashboard/privacy">https://sensotrend.com/dashboard/privacy</a>
          </li>
          <li>
            Uudet käyttöehdot: <a
            href="https://sensotrend.com/dashboard/eula">https://sensotrend.com/dashboard/eula</a>
          </li>
          <li>
            {t('More information on the Nightscout.fi service:')}  <a
            href="https://nightscout.fi/shutdown">https://nightscout.fi/shutdown</a>
          </li>
        </ul>
      </main>
    </Fragment>
  );
}

export default GoodBye2;
