import React, { Fragment, useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import UserSettingsContext from './UserSettingsContext';

const glucometers = [
  {
    id: 'a',
    name: 'nPop',
    title: 'CareSens N POP (i-Sens)',
  },
  {
    id: 'b',
    name: 'contourNext',
    title: 'Contour NEXT (Ascensia)',
  },
];

const cgms = [
  {
    id: 1,
    name: 'libre',
    title: 'Freestyle Libre (Abbott)',
  },
  {
    id: 2,
    name: 'dexcom',
    title: 'Dexcom',
  },
  {
    id: 3,
    name: 'guardian',
    title: 'Guardian Connect (Medtronic)',
  },
  {
    id: 4,
    name: 'eversense',
    title: 'Eversense',
  },
];

const pumps = [
  {
    id: 'A',
    name: 'combo',
    title: 'Accu-Chek Spirit Combo (Roche)',
  },
  {
    id: 'B',
    name: 'insight',
    title: 'Accu-Chek Insight (Roche)',
  },
  {
    id: 'C',
    name: 'solo',
    title: 'Accu-Chek Solo (Roche)',
  },
  {
    id: 'D',
    name: '640g',
    title: 'Minimed 640G (Medtronic)',
  },
  {
    id: 'E',
    name: '670g',
    title: 'Minimed 670G (Medtronic)',
  },
  {
    id: 'F',
    name: '780g',
    title: 'Minimed 780G (Medtronic)',
  },
  {
    id: 'G',
    name: 'omnipod',
    title: 'Omnipod (Insulet)',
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
    title: 'Verensokerimittarit',
    devices: glucometers,
  },
  {
    name: 'cgms',
    title: 'Glukoosisensorit',
    devices: cgms,
  },
  {
    name: 'pumps',
    title: 'Insuliinipumput',
    devices: pumps,
  },
  {
    name: 'services',
    title: 'Pilvipalvelut',
    devices: services,
  },
];

export function populateDevices(devicesString = '') {
  return categories.reduce((arr, category) => [
    ...arr,
    ...category.devices.filter(device => devicesString.indexOf(device.id) >= 0),
  ], []);
}

function Downloads() {
  const { userSettings, setUserSettings } = useContext(UserSettingsContext);

  const { preselectedDevices = '', selectedDevices = [] } = userSettings;

  const selectedDeviceIds = selectedDevices.map(device => device.id).join('');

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
    history.push(devices ? '/sovellukset' : '/tulevaisuus');
  }

  return (
    <Fragment>
      <header>
        <h1>Siirrä tietosi Omatietovarantoon</h1>
      </header>
      <main>
        <p>Tietojen siirto Omatietovarantoon riippuu siitä, mitä laitteita käytät.</p>
        <h2>Valitse käyttämäsi laitteet tästä.</h2>
        <div className="input">
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value.toLowerCase())}
          />
          <label htmlFor="search">Etsi</label>
        </div>
        <form onSubmit={processForm}>
          {categories.map(category => (
            <fieldset key={category.name}>
              <legend>{category.title}</legend>
              {category.devices.map(entry => (!search
                || entry.title.toLowerCase().indexOf(search) >= 0
                || entry.name.toLowerCase().indexOf(search) >= 0
                ? (
                  <div key={entry.id}>
                    <input
                      id={entry.name}
                      type="checkbox"
                      name={entry.name}
                      checked={selectedState.indexOf(entry.id) >= 0}
                      onChange={(event) => {
                        setSelectedState(event.target.checked
                          ? `${selectedState}${entry.id}`
                          : selectedState.replace(entry.id, ''));
                      }}
                    />
                    <label htmlFor={entry.name}>{entry.title}</label>
                  </div>
                )
                : undefined
              ))}
            </fieldset>
          ))}
          <input type="submit" value="OK" />
        </form>
      </main>
    </Fragment>
  );
}

export default Downloads;
