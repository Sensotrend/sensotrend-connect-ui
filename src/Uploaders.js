import React, { Fragment, useContext, useMemo } from 'react';

import CallToAction from './CallToAction';
import UserSettingsContext from './UserSettingsContext';
import './downloads.css';
import { Link } from 'react-router-dom';
import { categories, populateDevices } from './Downloads';


/*
const [cloud, mobile, uploader] = ['cloud', 'mobile', 'uploader'];

const uploaderMap = {
  A: {
    connection: uploader,
    info: 'CareSens N POP -mittarille on tulossa tuki Uploader -sovellukseen. Ladataksesi tiedot Uploaderin kautta tarvitset yhteensopivan latauskaapelin, kysy sitä hoitopaikastasi. Halutessasi voit käyttää Bluetooth-yhteensopivaa mittaria, jolle tuki jo löytyy. Siihen käyvät samat liuskat.',
  },
  B: {
    connection: uploader,
  },
  '1': {
    connections: [uploader, cloud],
    info: 'Voit käyttää Uploader-sovellusta Libren oman lukijalaitteen tietojen purkamiseen.',
  },
}

const uploaderFutureDevices = {
  'A': 'CareSens N POP -mittarille on tulossa tuki Uploader -sovellukseen. Ladataksesi tiedot Uploaderin kautta tarvitset yhteensopivan latauskaapelin, kysy sitä hoitopaikastasi. Halutessasi voit käyttää Bluetooth-yhteensopivaa mittaria, jolle tuki jo löytyy. Siihen käyvät samat liuskat.',
  '1': 'Abbottin LibreView -pilvipalvelulle '
};

*/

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

function formatFriendlyFrom(devices) {
  const categorized = categories.reduce((o, c) => {
    o[c.name] = [];
    return o;
  }, {});
  devices.forEach((d) => {
    const category = getCategory(d);
    const shortName = d.title.replace(/ \(.+\)/, '');
    categorized[category].push(`${
      shortName
    }${
      shortName.indexOf(' ') > 0 ? ' ' : ''
    }-`);
  });
  console.log({ categorized });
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
    categorized.cgms.length === 1 ? 'sensorista' : 'sensoreista'
  }`
  : undefined;
  const pumps = categorized.pumps.length
  ? `${
    formatPlural(categorized.pumps)
  }${
    categorized.pumps.length === 1 ? 'pumpusta' : 'pumpuista'
  }`
  : undefined;
  console.log({ meters, cgms, pumps });
  return formatPlural([meters, cgms, pumps].filter(e => !!e), ' sekä ');
}

const allUploaderDevices = 'ab124ABCDEFG';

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

  console.log({ devices, uploaderDevices }, formatFriendlyFrom(uploaderDevices));

  return (
    <Fragment>
      <header>
        <h1>Lataussovellukset</h1>
      </header>
      <main id="uploaders">
        {devices.length
          ? (
            <h2>Valitsemillesi laitteille sopivat seuraavat sovellukset:</h2>
          )
          : (
            <Fragment>
              <h2>Tietojen siirtämiseksi omatietovarantoon on monta vaihtoehtoa</h2>
              <p>
                Voit selvittää itsellesi parhaiten soveltuvat tavat <Link
                to="/lataukset">valitsemalla käyttämäsi laitteet</Link>.
              </p>
            </Fragment>
          )
        }
        {!devices.length || devices.some(device => device.id === 'v' || device.id === 2)
          ? (
            <section>
              <p>
                Jos käytössäsi on Dexcomin Clarity-pilvipalvelu, voit siirtää tiedot
                automatisoidusti Omatietovarantoon.
              </p>
              <CallToAction action="/clarity">
                Liitä Clarity -pilvipalvelu!
              </CallToAction>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device =>
          device.id === 'D' || device.id === 'E' || device.id === 'F' || device.id === 3)
          ? (
            <section>
              <p>
                Jos purat laitteesi tietoja Medtronicin CareLink-palveluun, voit siirtää tiedot
                automatisoidusti Omatietovarantoon.
              </p>
              <CallToAction action="/carelink">
                Liitä CareLink -pilvipalvelu!
              </CallToAction>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'W' || device.id === 1)
          ? (
            <section>
              <p>
                Jos käytät Libre-sensorin lukemiseen kännykkääsi tai jos lataat lukijalaitteen tiedot
                LibreView-pilvipalveluun, voit siirtää tiedot suoraan pilvipalvelusta.
              </p>
              <CallToAction action="/libreview">
                Siirrä tiedot LibreView-palvelusta!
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
              </section>
              <section>
                <p>
                  Voit myös liittää oman Nightscout-palvelusi suoraan tietolähteeksi Sensotrend Dashboard
                  -sovellukseen.
                </p>
                <CallToAction action="/nightscout-direct">
                  Liitä Nightscout tietolähteeksi!
                </CallToAction>
              </section>
            </Fragment>
          )
          : undefined
        }
        {uploaderDevices.length
          ? (
            <section>
              {uploaderDevices.length < 6
              ? (
                <p>
                  {formatFriendlyFrom(uploaderDevices)} tietojen lataaminen onnistuu tietokoneelle
                  asennettavalla Sensotrend Uploader -sovelluksella.
                </p>
              )
              : (
                <Fragment>
                  <h4>Sensotrend Uploader tukee tiedonsiirtoa näistä laitteista:</h4>
                  <ul>
                    {uploaderDevices.map(device => (
                      <li key={device.name}>{device.title}</li>
                    ))}
                  </ul>
                </Fragment>
              )
              }
              <CallToAction action="/uploader">
                Lataa Sensotrend Uploader!
              </CallToAction>
              {uploaderDevices.some(device => device.id === 'a')
                ? (
                  <Fragment>
                    <p className="info">
                      <strong>
                        CareSens N POP -mittarille on tulossa tuki Sensotrend Uploader
                        -sovellukseen.
                      </strong>
                    </p>
                    <p className="info">
                      Jos haluat tietää heti, kun tietojen lataaminen on mahdollista, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('CareSens N POP')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee CareSens N POP -mittaria.\n\nKiitokset!\n'
                        )
                      }`}>kerro meille</a>, niin pidämme sinut ajan tasalla!
                    </p>
                    <p className="info">
                      Ladataksesi tiedot CareSens N POP -mittarista tarvitset yhteensopivan <Link
                      to="http://www.medcase.fi/diabetes/tuotteet/?id=caresens_smartlog_kaapeli"
                      target="_blank" rel="noopener noreferrer">tiedonsiirtokaapelin</Link>, kysy
                      sitä hoitopaikastasi.
                    </p>
                    <p className="info">
                      Vaihtoehtoisesti, mikäli mahdollista, voit myös käyttää
                      Bluetooth-yhteensopivaa mittaria (<Link
                      to="http://medcase.fi/diabetes/tuotteet/?id=caresens_n_premier_verensokerimittari"
                      target="_blank" rel="noopener noreferrer">CareSens Premier</Link> tai <Link
                      to="http://medcase.fi/diabetes/tuotteet/?id=caresens_dual_verensokerimittari_ketoainemittari"
                      target="_blank" rel="noopener noreferrer">CareSens Dual</Link>), joille tuki
                      jo löytyy. Näihin mittareihin käyvät samat liuskat kuin CareSens N POP
                      -mittariin.
                    </p>
                  </Fragment>
                ) 
                : undefined
              }
              {uploaderDevices.some(device => device.id === 'A')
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

            </section>

          )
          : undefined
        }
        {!devices.length || devices.some(device =>
          device.id === 'D' || device.id === 'E' || device.id === 'F')
          ? (
            <section>
              <p>
                Mikäli sinulla on yhteensopiva Android-puhelin ja USB-OTG-kaapeli, tietojen siirto
                onnistuu Medtronicin Minimed-pumppujärjestelmistä myös Sensotrend Mobile Medtronic
                Uploader -mobiilisovelluksella.
              </p>
              <CallToAction action="/uploader">
                Lataa Sensotrend Mobile Medtronic Uploader!
              </CallToAction>
            </section>
          )
          : undefined
        }
        <p>
          Kun olet siirtänyt tietoja Omatietovarantoon, pääset tarkastelemaan niitä esimerkiksi
          Sensotrend Dashboard -sovelluksella.
        </p>
        <CallToAction action="/dashboard">
          Tarkastele tietoja!
        </CallToAction>
      </main>
    </Fragment>
  );
}

export default Uploaders;
