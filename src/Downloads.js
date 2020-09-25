import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';

const glucometers = [

];

const cgms = [

];

const pumps = [

];

const services = [

];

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

  return (
    <Fragment>
      <header>
        <h1>Siirrä tietosi Omatietovarantoon</h1>
      </header>
      <main>
        <p>Tietojen siirto Omatietovarantoon riippuu siitä, mitä laitteita käytät.</p>
        <p>Valitse käyttämäsi laitteet tästä.</p>
        <form>
          <fieldset>
            <legend>Verensokerimittarit</legend>
            {glucometers.map(entry => (
              <div key={entry.name}>
                <input
                  id={entry.name}
                  type="checkbox"
                  name={entry.name}
                  checked={entry.selected}
                  onChange={(event) => setState({
                    ...state,
                    glucometers: 
                  })}
                />
                <label htmlFor="marketing">Viestit palvelun kehittymisestä</label>
              </div>

            ))}
            <div>
              <input
                id="marketing"
                type="checkbox"
                name="marketing"
                checked={marketing}
                onChange={(event) => setMarketing(event.target.checked)}
              />
              <label htmlFor="marketing">Viestit palvelun kehittymisestä</label>
            </div>

            <in
          </fieldset>
          <fieldset>
            <legend>Glukoosisensorit</legend>
          </fieldset>
          <fieldset>
            <legend>Insuliinipumput</legend>
          </fieldset>
          <fieldset>
            <legend>Pilvipalvelut</legend>
          </fieldset>
        </form>
        <Link to="/omatietovaranto">
          <button>Eteenpäin!</button>
        </Link>
      </main>
    </Fragment>
  );
}

export default Downloads;
