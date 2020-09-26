import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useHistory } from 'react-router-dom';

const glucometers = [
  {
    name: 'nPop',
    title: 'CareSens N POP (i-Sens)',
  },
  {
    name: 'contourNext',
    title: 'Contour NEXT (Ascensia)',
  },
];

const cgms = [
  {
    name: 'libre',
    title: 'Freestyle Libre (Abbott)',
  },
  {
    name: 'dexcom',
    title: 'Dexcom',
  },
  {
    name: 'guardian',
    title: 'Guardian Connect (Medtronic)',
  },
  {
    name: 'eversense',
    title: '',
  },
];

const pumps = [
  {
    name: 'combo',
    title: 'Accu-Chek Spirit Combo (Roche)',
  },
  {
    name: 'insight',
    title: 'Accu-Chek Insight (Roche)',
  },
  {
    name: 'solo',
    title: 'Accu-Chek Solo (Roche)',
  },
  {
    name: 'series600',
    title: 'Minimed 640G (Medtronic)',
  },
  {
    name: 'series600',
    title: 'Minimed 670G (Medtronic)',
  },
  {
    name: 'series600',
    title: 'Minimed 780G (Medtronic)',
  },
  {
    name: 'omnipod',
    title: 'Omnipod (Insulet)',
  },
];

const services = [
  {
    name: 'carelink',
    title: 'CareLink (Medtronic)',
  },
  {
    name: 'clarity',
    title: 'Clarity (Dexcom)',
  },
  {
    name: 'libreView',
    title: 'LibreView (Abbott)',
  },
  {
    name: 'nightscout',
    title: 'Nightscout',
  },
  {
    name: 'smartLog',
    title: 'SmartLog (iSens)',
  },
  {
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

function isSelected(device) {
  return device.selected;
}

function Downloads() {
  const preselectedDevices = {}; // get from context

  function checkSuggestions(device) {
    // We would add the selected property here
    return device;
  }

  const [state, setState] = useState({
    glucometers: glucometers.map(checkSuggestions),
    cgms: cgms.map(checkSuggestions),
    pumps: pumps.map(checkSuggestions),
    services: services.map(checkSuggestions),
  });

  const [processing, setProcessing] = useState(false);

  const active = useRef(true);

  const history = useHistory();

  useEffect(() => {
    return () => {
      active.current = false;
    } 
  }, []);

  function processForm(event) {
    event.preventDefault();
    if (processing) {
      return;
    }
    setProcessing(true);
    window.setTimeout(() => {
      if (!active.current) {
        // We have been unmounted already
        return;
      }
      const devices = [];
      state.glucometers.reduce(isSelected, devices);
      state.cgms.reduce(isSelected, devices);
      state.pumps.reduce(isSelected, devices);
      state.services.reduce(isSelected, devices);
      setProcessing(false);
      history.push({ pathname: '/uploaders', state: devices });
    }, 600);
  }


  return (
    <Fragment>
      <header>
        <h1>Siirrä tietosi Omatietovarantoon</h1>
      </header>
      <main>
        <p>Tietojen siirto Omatietovarantoon riippuu siitä, mitä laitteita käytät.</p>
        <p>Valitse käyttämäsi laitteet tästä.</p>
        <form onSubmit={processForm}>
          {categories.map(category => (
            <fieldset key={category.name}>
              <legend>{category.title}</legend>
              {category.devices.map(entry => (
                <div key={entry.name}>
                  <input
                    id={entry.name}
                    type="checkbox"
                    name={entry.name}
                    checked={entry.selected}
                    onChange={(event) => {
                      // This is a bit of a hack.
                      // Creating a fresh immutable state would be more complex.
                      // Update the object directly in the state
                      entry.selected = event.target.checked;
                      // Notify react that we have changed something in state...
                      setState({
                        ...state,
                        updated: new Date().getTime(),
                      });
                    }}
                  />
                  <label htmlFor={entry.name}>{entry.title}</label>
                </div>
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
