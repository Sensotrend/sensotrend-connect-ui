import React, { Fragment, useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';
import { categories, populateDevices } from './Devices';
import './downloads.css';

const categoryLookup = [ ...categories].sort((a, b) => a.devices.length < b.devices.length);
function getCategory(device) {
  let category;
  categoryLookup.some(c => c.devices.some((d) => {
    if (d.id === device.id) {
      category = c.name;
      return true;
    }
    return false;
  }));
  return category;
}

function formatPlural(arr, j = ' ja ') {
  return arr.join(', ').replace(/(, )(?!.*\1)/, j);
}

function getShortName(device) {
  return device.title.replace(/ \(.+\)/, '');
}

function formatFriendlyFrom(devices) {
  const categorized = categories.reduce((o, c) => {
    o[c.name] = [];
    return o;
  }, {});
  devices.forEach((d) => {
    const category = getCategory(d);
    const shortName = getShortName(d);
    categorized[category].push(`${
      shortName
    }${
      shortName.indexOf(' ') > 0 ? ' ' : ''
    }-`);
  });
  const meters = categorized.glucometers.length
  ? `${
    formatPlural(categorized.glucometers)
  }${
    categorized.glucometers.length === 1 ? 'mittarista' : 'mittareista'
  }`
  : undefined;
  const cgms = categorized.cgms.length
  ? `${
    formatPlural(categorized.cgms)
  }${
    categorized.cgms.length === 1 ? 'sensorin lukijalaitteesta' : 'sensoreiden lukijalaitteista'
  }`
  : undefined;
  const pumps = categorized.pumps.length
  ? `${
    formatPlural(categorized.pumps)
  }${
    categorized.pumps.length === 1 ? 'pumpusta' : 'pumpuista'
  }`
  : undefined;
  return formatPlural([meters, cgms, pumps].filter(e => !!e), ' sekä ');
}

const allUploaderDevices                = 'abcdefghijklmnopqrst1234567ABCDEFGHIJKLMNOPQRS';
const currentlySupportedUploaderDevices = 'abcdefghijlmnopqrst12356DEFGHIJKLMNOPQRS';

function Uploaders() {
  const { userSettings } = useContext(UserSettingsContext);
  const { preselectedDevices = '', selectedDevices } = userSettings;
  const devices = selectedDevices !== undefined
    ? selectedDevices
    : populateDevices(preselectedDevices);

  const uploaderDevices = useMemo(() =>
    devices.length
      ? devices.filter(device => allUploaderDevices.indexOf(device.id) >= 0)
      : populateDevices(allUploaderDevices),
    [devices],
  );

  const supportedUploaderDevices = useMemo(() =>
    uploaderDevices.length
      ? uploaderDevices.filter(device => currentlySupportedUploaderDevices.indexOf(device.id) >= 0)
      : populateDevices(allUploaderDevices),
    [uploaderDevices],
  );

  return (
    <Fragment>
      <header>
        <h1>Lataus&shy;sovellukset</h1>
      </header>
      <main id="uploaders">
        {devices.length
          ? (
            <h2>Valitsemillesi laitteille sopivat seuraavat sovellukset:</h2>
          )
          : (
            <Fragment>
              <h2>Tietojen siirtämiseksi omatieto&shy;varantoon on monta vaihtoehtoa</h2>
              <p>
                Voit selvittää itsellesi parhaiten soveltuvat tavat <Link
                to="/devices">valitsemalla käyttämäsi laitteet</Link>.
              </p>
            </Fragment>
          )
        }
        {uploaderDevices.length
          ? (
            <section>
              {supportedUploaderDevices.length
               ? (supportedUploaderDevices.length < 6
                  ? (
                    <p>
                      <strong>{formatFriendlyFrom(supportedUploaderDevices)}</strong> tietojen
                      lataaminen onnistuu tietokoneelle asennettavalla Sensotrend Uploader
                      -sovelluksella.
                    </p>
                  )
                  : (
                    <Fragment>
                      <h4>Sensotrend Uploader tukee tiedonsiirtoa näistä laitteista:</h4>
                      <ul>
                        {supportedUploaderDevices.map(device => (
                          <li key={device.name}><strong>{getShortName(device)}</strong></li>
                        ))}
                      </ul>
                    </Fragment>
                  )
               )
               : undefined
              }
              {uploaderDevices.some(device => device.name === 'caresensNPop')
                ? (
                  <Fragment>
                    <p className="future info">
                      <strong>
                        CareSens N POP -mittarille on tulossa tuki Sensotrend Uploader
                        -sovellukseen.
                      </strong>
                    </p>
                    <p className="future info">
                      Jos haluat tietää heti, kun tietojen lataaminen on mahdollista, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('CareSens N POP')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee CareSens N POP -mittaria.\n\nKiitokset!\n'
                        )
                      }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
                    </p>
                    <p className="future info">
                      Ladataksesi tiedot CareSens N POP -mittarista tarvitset yhteensopivan <a
                      href="http://www.medcase.fi/diabetes/tuotteet/?id=caresens_smartlog_kaapeli"
                      target="_blank" rel="noopener noreferrer">tiedonsiirtokaapelin</a>, kysy
                      sitä hoitopaikastasi.
                    </p>
                    <p className="future info">
                      Vaihtoehtoisesti, mikäli mahdollista, voit myös käyttää
                      Bluetooth-yhteensopivaa mittaria (<a
                      href="http://medcase.fi/diabetes/tuotteet/?id=caresens_n_premier_verensokerimittari"
                      target="_blank" rel="noopener noreferrer">CareSens Premier</a> tai <a
                      href="http://medcase.fi/diabetes/tuotteet/?id=caresens_dual_verensokerimittari_ketoainemittari"
                      target="_blank" rel="noopener noreferrer">CareSens Dual</a>). Kysy näitä
                      mittareita hoitopaikastasi!
                    </p>
                  </Fragment>
                ) 
                : undefined
              }
              {uploaderDevices.some(device => (device.id === 'A') || (device.id === 'B') || device.id === 'C')
                ? (
                  <Fragment>
                    <p className="info">
                      <strong>
                        Accu-Chek-pumpuille on tulossa tuki Sensotrend Uploader -sovellukseen.
                      </strong>
                    </p>
                    <p className="info">
                      Jos haluat tietää heti, kun tietojen lataaminen on mahdollista, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('Accu-Chek-pumput')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee tiedonsiirtoa Accu-Chek-pumpuista.\n\nKiitokset!\n'
                        )
                      }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
                    </p>
                  </Fragment>
                ) 
                : undefined
              }
              {uploaderDevices.some(device => device.id === 4)
                ? (
                  <Fragment>
                    <p className="info">
                      <strong>
                        Harkitsemme tuen toteuttamista Eversense-sensorin tietojen siirtämiseen Omatietovarantoon.
                      </strong>
                    </p>
                    <p className="info">
                      Jos haluat tietää asiasta tarkemmin, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('Accu-Chek-pumput')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee tiedonsiirtoa Eversense-sensorista.\n\nKiitokset!\n'
                        )
                      }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
                    </p>
                  </Fragment>
                ) 
                : undefined
              }

              <CallToAction action="/uploader">
                Lataa Sensotrend Uploader!
              </CallToAction>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'X')
          ? (
            <Fragment>
              <section>
                <p>
                  Nightscout-sovelluksista tiedot voi siirtää Omatietovarantoon Nightscout Connect
                  -palvelun avulla.
                </p>
                <CallToAction action="/nightscout-connect">
                  Ota käyttöön Nightscout Connect!
                </CallToAction>
                <p>
                  Voit myös liittää oman Nightscout-palvelusi suoraan tietolähteeksi Sensotrend
                  Dashboard -sovellukseen.
                </p>
                <CallToAction action="/nightscout-direct">
                  Liitä Nightscout tietolähteeksi!
                </CallToAction>
              </section>
            </Fragment>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'V' || device.id <= 3)
          ? (
            <section>
              <p className="future info">
                Työstämme parhaillaan liityntää Dexcomin Clarity-pilvipalveluun, jotta
                tietojen siirto sieltä Omatietovarantoon onnistuisi automatisoidusti.
              </p>
              <p className="future info">
                Jos haluat tietää heti, kun Clarity-palvelun liittäminen on mahdollista, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Dexcom Clarity')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee Dexcomin Clarity-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
              </p>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'U' ||
          device.id === 'D' || device.id === 'E' || device.id === 'F' || device.id === 7)
          ? (
            <section>
              <p className="future info">
                Työstämme parhaillaan liityntää Medtronicin CareLink-pilvipalveluun, jotta
                tietojen siirto sieltä Omatietovarantoon onnistuisi automatisoidusti.
              </p>
              <p className="future info">
                Jos haluat tietää heti, kun CareLink-palvelun liittäminen on mahdollista, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Medtronic CareLink -pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee Medtronicin CareLink-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
              </p>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'W' || device.id === 5)
          ? (
            <section>
              <p className="future info">
                Jos käytät Libre-sensorin lukemiseen kännykkääsi tai jos lataat lukijalaitteen
                tiedot LibreView-pilvipalveluun, voit tulevaisuudessa siirtää tiedot suoraan
                pilvipalvelusta.
              </p>
              <p className="future info">
                Työstämme parhaillaan liityntää Abbottin LibreView-pilvipalveluun, jotta
                tietojen siirto sieltä Omatietovarantoon onnistuisi automatisoidusti.
              </p>
              <p className="future info">
                Jos haluat tietää heti, kun LibreView-palvelun liittäminen on mahdollista, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('LibreView-pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee LibreView-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
              </p>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'Z')
          ? (
            <section>
              <p className="future info">
                Harkitsemme parhaillamme liitynnän toteuttamista Tidepoolin pilvipalveluun, jotta
                tietojen siirto sieltä Omatietovarantoon onnistuisi automatisoidusti.
              </p>
              <p className="future info">
                Jos olet kiinnostunut tästä mahdollisuudesta, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Tidepool-pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nMinua kiinnostaisi kuulla suunnitelmista Tidepool-palvelun liittämisestä Omatietovarantoon. Kerrotteko lisää asiasta?\n\nKiitokset!\n'
                  )
                }`}>otathan yhteyttä</a>, niin keskustellaan aiheesta tarkemmin!
              </p>
            </section>
          )
          : undefined
        }

        {!devices.length || devices.some(device => device.id >= 'F' && device.id <= 'M')
          ? (
            <section>
              <p className="future info">
                Työstämme parhaillaan myös <strong>mobiilisovellusta</strong> tietojen
                siirtämiseksi Medtronicin pumppujärjestelmistä.
              </p>
              <p className="future info">
                Mikäli sinulla on yhteensopiva Android-puhelin ja USB-OTG-kaapeli, tietojen siirto
                onnistuu Medtronicin Minimed-pumppujärjestelmistä myös Sensotrend Mobile Medtronic
                Uploader -mobiilisovelluksella.
              </p>
              <p className="future info">
                Jos haluat tietää heti, kun Sensotrend Mobile Medtronic Uploader -sovellus on
                ladattavissa, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Sensotrend Mobile Medtronic Uploader')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Mobile Medtronic Uploader on ladattavissa.\n\nKiitokset!\n'
                  )
                }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
              </p>
            </section>
          )
          : undefined
        }
        <p>
          Kun olet siirtänyt tietoja Omatietovarantoon, pääset tarkastelemaan niitä esimerkiksi
          Sensotrend Dashboard -sovelluksella.
        </p>
        <Link className="button" to="/dashboard">
          Tarkastele tietoja!
        </Link>
      </main>
    </Fragment>
  );
}

export default Uploaders;
