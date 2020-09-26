import React from 'react';
import { BrowserRouter as Router, Link, Redirect, Route, Switch } from "react-router-dom";
import CheckEmail from './CheckEmail';
import Connected from './Connected';
import ConnectKantaPHR from './ConnectKantaPHR';
import Downloads from './Downloads';
import Register from './Register';
import Registered from './Registered';
import Uploaders from './Uploaders';
import Welcome from './Welcome';

const base = process.env.PUBLIC_URL;
const supportsHistory = 'pushState' in window.history;

function RedirectExternal({ to }) {
  if (navigator.userAgent !== 'ReactSnap') {
    console.log('Redirecting', { to });
    document.location.replace(to.pathname || to);
  }
  return null;
}

function Routes() {
  return (
    <Router basename={base} forceRefresh={!supportsHistory}>
      <article>
        <Switch>
          <Route path="/dashboard">
            <RedirectExternal to="/dashboard-new/" />
          </Route>
          <Route path="/sharing">
            <RedirectExternal to="/dashboard-new/sharing/" />
          </Route>
          <Route path="/connectKanta">
            <RedirectExternal
              to={`${
                document.location.origin
              }/api/authenticate/omakanta?redirect=${
                encodeURIComponent(`${
                  document.location.href.substring(
                    0,
                    document.location.href.lastIndexOf('/'),
                  )
                }/liitetty`)
              }`}
            />
          </Route>
          <Route path="/tervetuloa" component={Welcome} />
          <Route path="/tiedot" component={Register} />
          <Route path="/vahvistus" component={CheckEmail} />
          <Route path="/valmis" component={Registered} />
          <Route path="/omatietovaranto" component={ConnectKantaPHR} />
          <Route path="/liitetty" component={Connected} />
          <Route path="/lataukset" component={Downloads} />
          <Route path="/sovellukset" component={Uploaders} />
          <Route path="/lataukset" component={Downloads} />
          <Route path="/api">
            <Redirect to="/liitetty" />
          </Route>

          <Route path="/">
            <Redirect to="/tervetuloa" />
          </Route>
        </Switch>
      </article>
      <footer>
        <div>Sensotrend Connect v.1.0.1 &copy;2020 Sensotrend Oy</div>
        <div>
          <span><Link className="inline" to="/ehdot">Käyttöehdot</Link></span> &middot; <span><Link
          className="inline" to="/yksityisyys">Tietosuoja</Link></span> &middot; <span><Link
          className="inline" to="/ohjeet">Ohjeet</Link></span></div>
      </footer>
    </Router >
  );
}

export default Routes;
