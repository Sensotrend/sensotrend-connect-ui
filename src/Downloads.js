import React, { Fragment, useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import UserSettingsContext from './UserSettingsContext';

const glucometers = [
  {
    id: 'A',
    name: 'nPop',
    title: 'CareSens N POP (i-Sens)',
  },
  {
    id: 'B',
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
    id: 'a',
    name: 'combo',
    title: 'Accu-Chek Spirit Combo (Roche)',
  },
  {
    id: 'b',
    name: 'insight',
    title: 'Accu-Chek Insight (Roche)',
  },
  {
    id: 'c',
    name: 'solo',
    title: 'Accu-Chek Solo (Roche)',
  },
  {
    id: 'd',
    name: '640g',
    title: 'Minimed 640G (Medtronic)',
  },
  {
    id: 'e',
    name: '670g',
    title: 'Minimed 670G (Medtronic)',
  },
  {
    id: 'f',
    name: '780g',
    title: 'Minimed 780G (Medtronic)',
  },
  {
    id: 'g',
    name: 'omnipod',
    title: 'Omnipod (Insulet)',
  },
];

const services = [
  {
    id: 'u',
    name: 'carelink',
    title: 'CareLink (Medtronic)',
  },
  {
    id: 'v',
    name: 'clarity',
    title: 'Clarity (Dexcom)',
  },
  {
    id: 'w',
    name: 'libreView',
    title: 'LibreView (Abbott)',
  },
  {
    id: 'x',
    name: 'nightscout',
    title: 'Nightscout',
  },
  {
    id: 'y',
    name: 'smartLog',
    title: 'SmartLog (iSens)',
  },
  {
    id: 'z',
    name: 'tidepool',
    title: 'Tidepool',
  },
];

const categories = [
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
    const devices = categories.reduce((arr, category) => [
      ...arr,
      ...category.devices.filter(device => selectedState.indexOf(device.id) >= 0),
    ], []);
    setUserSettings({
      ...userSettings,
      selectedDevices: devices,
    });
    setProcessing(false);
    history.push(devices ? '/sovellukset' : '/tulevaisuus');
  }

  console.log({ categories, selectedState, userSettings });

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
                        console.log('Setting state', entry, event.target.checked, event.target.checked
                          ? `${selectedState}${entry.id}`
                          : selectedState.replace(entry.id, ''));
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
