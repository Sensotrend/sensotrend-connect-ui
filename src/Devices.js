import React, { Fragment, useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import UserSettingsContext from './UserSettingsContext';
import './form.css';

const glucometers = [
  {
    id: 'a',
    name: 'accuckekAvivaConnect',
    title: 'Accu-Chek Aviva Connect (Roche)',
  },
  {
    id: 'b',
    name: 'accuchekGuide',
    title: 'Accu-Chek Guide (Roche)',
  },
  {
    id: 'c',
    name: 'accuchekGuideMe',
    title: 'Accu-Chek Guide Me (Roche)',
  },
  {
    id: 'd',
    name: 'contourNext',
    title: 'Contour Next (Ascensia / Bayer)',
  },
  {
    id: 'e',
    name: 'contourNextLink',
    title: 'Contour Next Link (Ascensia / Bayer)',
  },
  {
    id: 'f',
    name: 'contourNextLink24',
    title: 'Contour Next Link 2.4 (Ascensia / Bayer)',
  },
  {
    id: 'g',
    name: 'contourNextOne',
    title: 'Contour Next One (Ascensia / Bayer)',
  },
  {
    id: 'h',
    name: 'contourNextUsb',
    title: 'Contour Next USB (Ascensia / Bayer)',
  },
  {
    id: 'i',
    name: 'contourUsb',
    title: 'Contour USB (Ascensia / Bayer)',
  },
  {
    id: 'j',
    name: 'caresensDualBle',
    title: 'CareSens Dual BLE (iSens)',
  },
  {
    id: 'k',
    name: 'caresensNPop',
    title: 'CareSens N POP (iSens)',
  },
  {
    id: 'l',
    name: 'caresensNPremierBle',
    title: 'CareSens N Premier BLE (iSens)',
  },
  {
    id: 'm',
    name: 'freestyleFreedomLite',
    title: 'Freestyle Freedom Lite (Abbott)',
  },
  {
    id: 'n',
    name: 'freestyleLite',
    title: 'Freestyle Lite (Abbott)',
  },
  {
    id: 'o',
    name: 'OnetouchUltra2',
    title: 'OneTouch Ultra 2 (Lifescan)',
  },
  {
    id: 'p',
    name: 'OnetouchUltraMini',
    title: 'OneTouch UltraMini (Lifescan)',
  },
  {
    id: 'q',
    name: 'OnetouchVerio',
    title: 'OneTouch Verio (Lifescan)',
  },
  {
    id: 'r',
    name: 'OnetouchVerioFlex',
    title: 'OneTouch Verio Flex (Lifescan)',
  },
  {
    id: 's',
    name: 'OnetouchVerioIq',
    title: 'OneTouch Verio IQ (Lifescan)',
  },
  {
    id: 't',
    name: 'precisionXtra',
    title: 'Precision Xtra (Abbott)',
  },
];

const cgms = [
  {
    id: 1,
    name: 'dexcomG4',
    title: 'Dexcom G4',
  },
  {
    id: 2,
    name: 'dexcomG5',
    title: 'Dexcom G5',
  },
  {
    id: 3,
    name: 'dexcomG6',
    title: 'Dexcom G6',
  },
  {
    id: 4,
    name: 'eversense',
    title: 'Eversense (Senseonics)',
  },
  {
    id: 5,
    name: 'freestyleLibre',
    title: 'Freestyle Libre (Abbott)',
  },
  {
    id: 6,
    name: 'freestyleLibrePro',
    title: 'Freestyle Libre Pro (Abbott)',
  },
  {
    id: 7,
    name: 'guardianConnect',
    title: 'Guardian Connect (Medtronic)',
  },
];

const pumps = [
  {
    id: 'A',
    name: 'accuchekCombo',
    title: 'Accu-Chek Spirit Combo (Roche)',
  },
  {
    id: 'B',
    name: 'accuchekInsight',
    title: 'Accu-Chek Insight (Roche)',
  },
  {
    id: 'C',
    name: 'accuchekSolo',
    title: 'Accu-Chek Solo (Roche)',
  },
  {
    id: 'D',
    name: 'animasPing',
    title: 'Animas Ping',
  },
  {
    id: 'E',
    name: 'animasVibe',
    title: 'Animas Vibe',
  },
  {
    id: 'F',
    name: 'minimed523',
    title: 'Minimed 523 (Medtronic)',
  },
  {
    id: 'G',
    name: 'minimed530G',
    title: 'Minimed 530G (Medtronic)',
  },
  {
    id: 'H',
    name: 'minimed554',
    title: 'Minimed 554 (Medtronic)',
  },
  {
    id: 'I',
    name: 'minimed640G',
    title: 'Minimed 640G (Medtronic)',
  },
  {
    id: 'J',
    name: '670g',
    title: 'Minimed 670G (Medtronic)',
  },
  {
    id: 'K',
    name: 'minimed723',
    title: 'Minimed 723 (Medtronic)',
  },
  {
    id: 'L',
    name: 'minimed754',
    title: 'Minimed 754 (Medtronic)',
  },
  {
    id: 'M',
    name: 'minimed780G',
    title: 'Minimed 780G (Medtronic)',
  },
  {
    id: 'N',
    name: 'omnipod',
    title: 'Omnipod (Insulet)',
  },
  {
    id: 'O',
    name: 'omnipodDash',
    title: 'Omnipod DASH (Insulet)',
  },
  {
    id: 'P',
    name: 'tFlex',
    title: 't:flex (Tandem)',
  },
  {
    id: 'Q',
    name: 'tSlim',
    title: 't:slim (Tandem)',
  },
  {
    id: 'R',
    name: 'tSlimG4',
    title: 't:slim G4 (Tandem)',
  },
  {
    id: 'S',
    name: 'tSlimX2',
    title: 't:slim X2 (Tandem)',
  },
];

const services = [
  {
    id: 'U',
    name: 'carelink',
    title: 'CareLink (Medtronic)',
  },
  {
    id: 'V',
    name: 'clarity',
    title: 'Clarity (Dexcom)',
  },
  {
    id: 'W',
    name: 'libreView',
    title: 'LibreView (Abbott)',
  },
  {
    id: 'X',
    name: 'nightscout',
    title: 'Nightscout',
  },
  {
    id: 'Y',
    name: 'smartLog',
    title: 'SmartLog (iSens)',
  },
  {
    id: 'Z',
    name: 'tidepool',
    title: 'Tidepool',
  },
];

export const categories = [
  {
    name: 'glucometers',
    title: 'Blood glucose meters',
    devices: glucometers,
  },
  {
    name: 'cgms',
    title: 'Continuous glucose monitors',
    devices: cgms,
  },
  {
    name: 'pumps',
    title: 'Insulin pumps',
    devices: pumps,
  },
  {
    name: 'services',
    title: 'Cloud services',
    devices: services,
  },
];

export function populateDevices(devicesString = '') {
  return categories.reduce(
    (arr, category) => [...arr, ...category.devices.filter((device) => devicesString.indexOf(device.id) >= 0)],
    []
  );
}

function Downloads() {
  const { t } = useTranslation('translations');

  const { userSettings, setUserSettings } = useContext(UserSettingsContext);

  const { preselectedDevices = '', selectedDevices = [] } = userSettings;

  const selectedDeviceIds = selectedDevices.map((device) => device.id).join('');

  const [selectedState, setSelectedState] = useState(selectedDeviceIds || preselectedDevices);

  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!selectedState && preselectedDevices) {
      // Initial info from the context
      setSelectedState(preselectedDevices);
    }
  }, [preselectedDevices, selectedState, setSelectedState]);

  const [processing, setProcessing] = useState(false);

  const history = useHistory();

  function processForm(event) {
    event.preventDefault();
    if (processing) {
      return;
    }
    setProcessing(true);
    const devices = populateDevices(selectedState);
    setUserSettings({
      ...userSettings,
      selectedDevices: devices,
    });
    setProcessing(false);
    history.push(devices ? `/uploaders?d=${selectedState}` : '/coming');
  }

  return (
    <Fragment>
      <header>
        <h1>{t('Transfer your data to Kanta PHR')}</h1>
      </header>
      <main>
        <p>{t('Data transfer to Kanta PHR is dependant on which devices you are using.')}</p>
        <h2>{t('Select your devices here.')}</h2>
        <div className="input">
          <input
            id="search"
            className={search ? 'has-content' : ''}
            type="search"
            value={search}
            autoFocus
            onChange={(event) => setSearch(event.target.value.toLowerCase())}
          />
          <label htmlFor="search">{t('Search')}</label>
        </div>
        <form onSubmit={processForm}>
          {categories.map((category) => (
            <fieldset key={category.name}>
              <legend>{t(category.title)}</legend>
              {category.devices.map((entry) =>
                !search ||
                entry.title.toLowerCase().indexOf(search) >= 0 ||
                entry.name.toLowerCase().indexOf(search) >= 0 ? (
                  <div key={entry.id}>
                    <input
                      id={entry.name}
                      type="checkbox"
                      name={entry.name}
                      checked={selectedState.indexOf(entry.id) >= 0}
                      onChange={(event) => {
                        setSelectedState(
                          event.target.checked ? `${selectedState}${entry.id}` : selectedState.replace(entry.id, '')
                        );
                      }}
                    />
                    <label htmlFor={entry.name}>{entry.title}</label>
                  </div>
                ) : undefined
              )}
            </fieldset>
          ))}
          <input type="submit" value="OK" />
        </form>
      </main>
    </Fragment>
  );
}

export default Downloads;
