import React, { Fragment, useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation('translations');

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
        {/*FIXME: implement "Lataus&shy;sovellukset" for finnish translation */}
        <h1>{t("Uploaders")}</h1>
      </header>
      <main id="uploaders">
        {devices.length
          ? (
            <h2>{t("The following applications are suitable for the devices you have selected")}:</h2>
          )
          : (
            <Fragment>
              {/* FIXME: implement "omatieto&shy;varantoon" for finnish translation */}
              <h2>{t("There are many options for transferring data to Kanta PHR")}</h2>
              <p>
                {t("You can find out the ways that work best for you")} <Link
                to="/devices">{t("by choosing the devices you use")}</Link>.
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
                      <strong>{formatFriendlyFrom(supportedUploaderDevices)}</strong>
                      {t(
                        "data can be uploaded by using the Sensotrend Uploader application installed on your computer."
                      )}
                    </p>
                  )
                  : (
                    <Fragment>
                      <h4>{t("Sensotrend Uploader supports data transfer from these devices")}:</h4>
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
                        {t("Support for the CareSens N POP blood glucose meter is coming to the Sensotrend Uploader application.")}
                      </strong>
                    </p>
                    {/* TODO: email message translation */}
                    <p className="future info">
                      {t("If you want to be notified as soon as it is possible to upload the data")}, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('CareSens N POP')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee CareSens N POP -mittaria.\n\nKiitokset!\n'
                        )
                      }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
                    </p>
                    {/* FIXME: different links for english translations? */}
                    <p className="future info">
                      {t("To transfer data from CareSens N POP blood glucose meter you need a compatible")} <a
                      href="http://www.medcase.fi/diabetes/tuotteet/?id=caresens_smartlog_kaapeli"
                        target="_blank" rel="noopener noreferrer">{t("data transfer cable")}</a>, 
                      {' ' + t("ask for one from your place of care.")}
                    </p>
                    <p className="future info">
                      {t("Alternatively, if available, you can also use a Bluetooth-enabled meter")} (<a
                      href="http://medcase.fi/diabetes/tuotteet/?id=caresens_n_premier_verensokerimittari"
                      target="_blank" rel="noopener noreferrer">CareSens Premier</a> {t("or")} <a
                      href="http://medcase.fi/diabetes/tuotteet/?id=caresens_dual_verensokerimittari_ketoainemittari"
                      target="_blank" rel="noopener noreferrer">CareSens Dual</a>). {t("Ask for these meters from your place of care!")}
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
                        {t("Support for Accu-Chek's pumps is coming to the Sensotrend Uploader application.")}
                      </strong>
                    </p>
                    {/* TODO: email message translation */}
                    <p className="info">
                      {t("If you want to be notified as soon as it is possible to upload the data")}, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('Accu-Chek-pumput')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee tiedonsiirtoa Accu-Chek-pumpuista.\n\nKiitokset!\n'
                        )
                      }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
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
                        {t(
                          "We are considering implementing support for transferring data from the Eversense sensor to Kanta PHR."
                        )}
                      </strong>
                    </p>
                    <p className="info">
                      {t("If you want to know more")}, <a
                      href={`mailto:info@sensotrend.com?subject=${
                        encodeURIComponent('Accu-Chek-pumput')
                      }&body=${
                        encodeURIComponent(
                          'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Uploader tukee tiedonsiirtoa Eversense-sensorista.\n\nKiitokset!\n'
                        )
                      }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
                    </p>
                  </Fragment>
                ) 
                : undefined
              }

              <CallToAction action="/uploader">
                {t("Download Sensotrend Uploader!")}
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
                  {t("From Nightscout applications, data can be transferred to Kanta PHR using Nightscout Connect.")}
                </p>
                <CallToAction action="/nightscout-connect">
                  {t("Start using Nightscout Connect!")}
                </CallToAction>
                <p>
                  {t("You may also link your Nightscout service directly as a data source for Sensotrend Dashboard application.")}
                </p>
                <CallToAction action="/nightscout-direct">
                  {t("Link Nightscout as a data source!")}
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
                {t(
                  "We are currently working with a link to Dexcom's Clarity cloud service to enable automatic transfer of data from there to Kanta PHR."
                )}
              </p>
              {/* TODO: email message translation */}
              <p className="future info">
                {t("If you want to be notified as soon as it is possible to link the nameOfService service", {nameOfService: "Clarity"})}, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Dexcom Clarity')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee Dexcomin Clarity-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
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
                {t(
                  "We are currently working with a link to Medtronic's CareLink cloud service to enable automatic transfer of data from there to Kanta PHR."
                )}
              </p>
              {/* TODO: email message translation */}
              <p className="future info">
              {t("If you want to be notified as soon as it is possible to link the nameOfService service", {nameOfService: "CareLink"})}, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Medtronic CareLink -pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee Medtronicin CareLink-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
              </p>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'W' || device.id === 5)
          ? (
            <section>
              <p className="future info">
                {t(
                  "If you use your smartphone to read the Libre sensor, or if you upload reader data to the LibreView cloud service, in the future you are able to transfer the data directly from the cloud service."
                )}
              </p>
              <p className="future info">
                {t(
                  "We are currently working with a link to Abbott's LibreView cloud service to enable automatic transfer of data from there to Kanta PHR."
                )}
              </p>
              {/* TODO: email message translation */}
              <p className="future info">
              {t("If you want to be notified as soon as it is possible to link the nameOfService service", {nameOfService: "LibreView"})}, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('LibreView-pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Connect tukee LibreView-pilvipalvelua.\n\nKiitokset!\n'
                  )
                }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
              </p>
            </section>
          )
          : undefined
        }
        {!devices.length || devices.some(device => device.id === 'Z')
          ? (
            <section>
              <p className="future info">
                {t(
                  "We are currently considering implementing a link to Tidepool's cloud service to enable automatic transfer of data from there to Kanta PHR."
                )}
              </p>
              {/* TODO: email message translation */}
              <p className="future info">
                {t("If you are interested in this possibility")}, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Tidepool-pilvipalvelu')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nMinua kiinnostaisi kuulla suunnitelmista Tidepool-palvelun liittämisestä Omatietovarantoon. Kerrotteko lisää asiasta?\n\nKiitokset!\n'
                  )
                }`}>{t("please be in touch")}</a>{t("and we'll discuss the topic in more detail!")}
              </p>
            </section>
          )
          : undefined
        }

        {!devices.length || devices.some(device => device.id >= 'F' && device.id <= 'M')
          ? (
            <section>
              <p className="future info">
                {t("We are currently also working")} <strong>{t("on a mobile application")}</strong> {t("to transfer data from Medtronic's pump systems.")}
              </p>
              <p className="future info">
                {t(
                  "If you own a compatible Android smartphone and a USB-OTG cable, data can also be transferred from Medtronic's Minimed pump systems with the Sensotrend Mobile Medtronic Uploader mobile application."
                )}
              </p>
              {/* TODO: email message translation */}
              <p className="future info">
                {t("If you want to be notified as soon as the Sensotrend Mobile Medtronic Uploader application is available for download")}, <a
                href={`mailto:info@sensotrend.com?subject=${
                  encodeURIComponent('Sensotrend Mobile Medtronic Uploader')
                }&body=${
                  encodeURIComponent(
                    'Hei Sensotrend,\n\nKertokaa minulle, kun Sensotrend Mobile Medtronic Uploader on ladattavissa.\n\nKiitokset!\n'
                  )
                }`}>{t("let us know")}</a>{t("and we'll keep you up to date!")}
              </p>
            </section>
          )
          : undefined
        }
        <p>
          {t(
            "Once you have transferred data to Kanta PHR, you are able to visualize it with Sensotrend Dashboard application, for example."
          )}
        </p>
        <Link className="button" to="/dashboard">
          {t("Visualize the data!")}
        </Link>
      </main>
    </Fragment>
  );
}

export default Uploaders;
