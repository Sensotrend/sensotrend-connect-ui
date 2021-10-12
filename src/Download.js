import React, { Fragment, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { dev } from './Routes';
import DevicesImage from './images/devices.jpg';
import DriversImage from './images/drivers.jpg';
import InstallImage from './images/install.jpg';
import InstalledImage from './images/installed.jpg';
import LoginImage from './images/login.jpg';
import OpenImage from './images/open.jpg';
import SaveImage from './images/save.jpg';
import TimezoneImage from './images/timezone.jpg';
import UploadImage from './images/upload.jpg';
import WaitImage from './images/wait.jpg';
import './downloads.css';
import './form.css';

function Download() {
  const { t } = useTranslation('translations');

  const { os } = useParams();
  const downloadFile = `/download/uploader?os=${os}`;

  useEffect(() => {
    if (!dev && os) {
      window.location = downloadFile;
    }
  }, [downloadFile, os]);

  return (
    <Fragment>
      <header>
        <h1>{t('Install Uploader!')}</h1>
      </header>
      <main id="download">
        <section id="downloadInfo">
          {os
          ? (
            <Fragment>
              <p>
                <strong>{t('The installation file should now be downloading to your computer.')}</strong>
              </p>
              <p>
                {t('If the download didn\'t start, download the file') + ' '}
                <a download href={downloadFile}>
                  {t('from here')}
                </a>
                .
              </p>
            </Fragment>
          )
          : (
            <p>
              <Link to="uploader">{t('Download Sensotrend Uploader!')}</Link>
            </p>
          )
          }
        </section>
        <article id="instructions">
          <section id="save">
            <img src={SaveImage} alt="save image"/>
            <p>Sobald Sie den Download gestartet haben, erscheint auf Ihrem Bildschirm dieses Fenster.</p>
            <p>Wählen Sie «Datei speichern».</p>
          </section>
          <section id="open">
            <img src={OpenImage} alt="open image"/>
            <p>Die Datei ist danach im Downloadordner Ihres Computers gespeichert.</p>
            <p>Wählen Sie die Datei «diabetesddossier.ch exe».</p>
          </section>
          <section id="install">
            <img src={InstallImage} alt="install image"/>
            <p>Nun startet das Installationsprogramm für die Treiber der Glukosemessgeräte.</p>
            <p>Wählen Sie «Weiter».</p>
          </section>
          <section id="drivers">
            <img src={DriversImage} alt="drivers image"/>
            <p>Wenn die Installation der Treiber erfolgt ist, werden Sie aufgefordert den Vorgang abzuschliessen.</p>
            <p>Wählen Sie «Fertig stellen».</p>
          </section>
          <section id="installed" >
            <img src={InstalledImage} alt="installed image"/>
            <p>Nun kann die Installation des Uploaders fertiggestellt werden.</p>
            <p>Wählen Sie «Fertigstellen».</p>
            <p>Der Uploader wird anschliessend automatisch gestartet.</p>
          </section>
          <section id="login">
            <img src={LoginImage} alt="login image"/>
            <p>Melden Sie sich mit ihrer E-Mail-Adresse und Ihrem Passwort an.</p>
            <p>Wählen Sie «Einloggen».</p>
          </section>
          <section id="timezone">
            <img src={TimezoneImage} alt="timzeone image"/>
            <p>Wählen Sie für die Schweiz die Zeitzone «Zürich».</p>
            <p>Klicken Sie auf Ihren Nahmen und wählen Sie aus der Menu «Geräte auswählen».</p>
          </section>
          <section id="devices">
            <img src={DevicesImage} alt="devices image"/>
            <p>Nun erscheint die Liste aller Geräte, welche über USB-Kabelverbindung mit Uploader Daten in Ihr Dossier laden können.</p>
            <p>Wählen Sie Ihr Gerät aus und wählen sie «Erledigt».</p>
          </section>
          <section id="upload">
            <img src={UploadImage} alt="upload image"/>
            <p>Verbinden Sie nun Ihr Gerät mit dem, zum Gerät mitgelieferten USB-Kabel an Ihren Computer an.</p>
            <p>Wählen Sie «Hochladen».</p>
          </section>
          <section id="wait">
            <img src={WaitImage} alt="wait image"/>
            <p>Die Daten werden nun hochgeladen. Dieser Vorgang dauert 30 Sekunden bis einige Minuten, je nachdem wie viele Daten hochgeladen werden müssen.</p>
            <p>Anschliessend können Sie Ihren Glukosebericht ansehen.</p>
            <p>Wählen Sie «Daten ansehen».</p>
          </section>
        </article>
        {/* 
        <section id="view">
          {t('When you have uploaded your data, you can see it in the') + ' '}
          <Link to="/dashboard">{t('Dashboard')}</Link>
          {t('.')}
        </section>
        */}
      </main>
    </Fragment>
  );
}

export default Download;
