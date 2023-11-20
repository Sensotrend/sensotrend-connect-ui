import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import CallToAction from './CallToAction';

function GoodBye2() {
  const { t } = useTranslation('');
  return (
    <Fragment>
      <header>
        <h1>
          {t('Data transfer between Sensotrend services and Omatietovaranto will end on 30.11.2023')}
        </h1>
      </header>
      <main id="terms-update">
        <small>{t('We will update this page as the case progresses.')}</small>
        <p>
          <small>
            <strong>Päivitetty diabetesviikolla 19.11.2023</strong>
          </small>
        </p>
        <h2>Käyttöehdot päivittyvät</h2>
        <p>
          Kanta-järjestelmän Omatietovarannon käyttö Sensotrendin palveluiden tietolähteenä päättyy
          1.12.2023. Tämän vuoksi myös palveluiden käyttöehdot päivittyvät.
        </p>
        <p>
          Käyttöehtojen ainoa olennainen muutos on, että tietoja ei enää tallenneta
          Omatietovarantoon eikä niitä myöskään lueta sieltä. Sen sijaan tietoja on mahdollisuus
          tallentaa Sensotrendin palveluun.
        </p>
        <p>
          Tämä koskee tällä hetkellä ainoastaan Sensotrend Uploader -sovelluksella palveluun
          tallennettavia tietoja sekä halutessasi Omatietovarannosta Sensotrendin palveluun ennen
          1.12.2023 kopioitavia tietoja. Eri pilvipalveluista (Dropbox, Google Fit, Oura,
          Nightscout) ladattavat tiedot ladataan jatkossakin palvelun osaksi suoraan noista
          palveluista eikä niitä tallenneta Sensotrendin palveluun.
        </p>
        <p>
          Mitään tietojasi ei katoa muutoksen yhteydessä. Omatietovarantoon tallennetut tiedot
          jäävät Omatietovarantoon, mutta Sensotrendin palvelut eivät enää kirjoita sinne uusia
          tietoja eivätkä myöskään lue tietoja sieltä.
        </p>
        <p>
          Jatkaaksesi palvelun käyttöä ja kopioidaksesi tietosi Omatietovarannosta, siirry
          hyväksymään uudet ehdot.
        </p>
        <CallToAction action={'/terms'}>Aloitetaan!</CallToAction>
        <p>
          Voit lukea myös <Link to="/goodbye-1">aiemman viestin aiheesta</Link>.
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
