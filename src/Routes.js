import React, { useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Redirect, Route, Switch } from "react-router-dom";

import { API, defaultRequestConfig, handleError } from './api';
import Connected from './Connected';
import ConnectKantaPHR from './ConnectKantaPHR';
import Downloads from './Downloads';
import Eula from './Eula';
import Footer from './Footer';
import Instructions from './Instructions';
import InstructionsUploader from './InstructionsUploader';
import InstructionsDashboardIntro from './InstructionsDashboardIntro';
import InstructionsLinks from './InstructionsLinks';
import InstructionsUploaderLibre from './InstructionsUploaderLibre';
import InstructionsUploaderMedtronic6xG from './InstructionsUploaderMedtronic6xG';
import InstructionsDashboard from './InstructionsDashboard';
import Privacy from './Privacy';
import Registered from './Registered';
import Uploaders from './Uploaders';
import UserSettingsContext from './UserSettingsContext';
import Welcome from './Welcome';

const base = process.env.PUBLIC_URL;
const supportsHistory = 'pushState' in window.history;
const noUser = {};

function RedirectExternal({ to }) {
  if (navigator.userAgent !== 'ReactSnap') {
    console.log('Redirecting', { to });
    document.location.replace(to.pathname || to);
  }
  return null;
}

function Routes() {
  const { userSettings, setUserSettings } = useContext(UserSettingsContext);
  const [user, setUser] = useState(undefined);

  const search = document.location.search || '';
  const tokenMatch = search.match(/(\?t=|&t=)([^&]+)/) || [];
  const token = tokenMatch[2];
  useEffect(() => {
    if (token) {
      setUserSettings({
        ...userSettings,
        token,
      });
    }
  }, [setUserSettings, token, userSettings]);

  const devicesMatch = search.match(/(\?d=|&d=)([^&]+)/) || [];
  const preselectedDevices = devicesMatch[2];

  useEffect(() => {
    if (preselectedDevices !== userSettings.preselectedDevices) {
      setUserSettings({
        ...userSettings,
        preselectedDevices,
      });
    }
  }, [preselectedDevices, setUserSettings, userSettings]);

  const emailVerificationTokenMatch = search.match(/(\?e=|&d=)([^&]+)/) || [];
  const emailVerificationToken = emailVerificationTokenMatch[2];

  useEffect(() => {
    if (emailVerificationToken !== userSettings.emailVerificationToken) {
      setUserSettings({
        ...userSettings,
        emailVerificationToken,
      });
    }
  }, [setUserSettings, userSettings, emailVerificationToken]);

  const passwordVerificationTokenMatch = search.match(/(\?e=|&d=)([^&]+)/) || [];
  const passwordVerificationToken = passwordVerificationTokenMatch[2];

  useEffect(() => {
    if (passwordVerificationToken !== userSettings.passwordVerificationToken) {
      setUserSettings({
        ...userSettings,
        passwordVerificationToken,
      });
    }
  }, [setUserSettings, userSettings, passwordVerificationToken]);

  useEffect(() => {
    if (user === undefined) {
      fetch(`${API}/user`, defaultRequestConfig)
      .then(handleError)
      .then((user) => {
        setUser(user);
      })
      .catch(() => {
        // no user
        setUser(noUser);
      });
    }
  }, [user, setUser]);

  function ProtectedRoute({ children, ...rest }) {
    return (
      <Route
        {...rest}
        render={({ location }) =>
          user !== noUser
           ? (
            children
          ) : (
            <RedirectExternal
              to={`/signin?redirect=${encodeURIComponent(document.location.href)}`}
            />
          )
        }
      />
    );
  }

  if (user === undefined) {
    // Still initializing
    return <div>...</div>
  }

  return (
    <Router basename={base} forceRefresh={!supportsHistory}>
      <article>
        <Switch>
          <Route path="/dashboard">
            <RedirectExternal to="/dashboard-new/agp" />
          </Route>
          <Route path="/sharing">
            <RedirectExternal to="/dashboard-new/sharing/" />
          </Route>
          <ProtectedRoute path="/connectKanta">
            <RedirectExternal
              to={`${document.location.origin
                }/api/authenticate/omakanta?redirect=${encodeURIComponent(`${document.location.href.substring(
                  0,
                  document.location.href.lastIndexOf('/'),
                )
                  }/liitetty`)
                }`}
            />
          </ProtectedRoute>
          <Route path="/tervetuloa" component={Welcome} />
          <ProtectedRoute path="/valmis">
            <Registered />
          </ProtectedRoute>
          <ProtectedRoute path="/omatietovaranto">
            <ConnectKantaPHR />
          </ProtectedRoute> 
          <ProtectedRoute path="/liitetty">
            <Connected />
          </ProtectedRoute>
          <Route path="/lataukset" component={Downloads} />
          <Route path="/sovellukset" component={Uploaders} />
          <Route path="/tulevaisuus" component={Connected} />
          <Route path="/ehdot" component={Eula} />
          <Route path="/yksityisyys" component={Privacy} />
          <Route path="/ohjeet/sensotrend-connect" component={Instructions} />
          <Route path="/ohjeet/sensotrend-uploader" component={InstructionsUploader} />
          <Route path="/ohjeet/sensotrend-dashboard-intro" component={InstructionsDashboardIntro} />
          <Route path="/ohjeet/linkit" component={InstructionsLinks} />
          <Route path="/ohjeet/uploader-libre" component={InstructionsUploaderLibre} />
          <Route path="/ohjeet/uploader-medtronic6xG" component={InstructionsUploaderMedtronic6xG} />
          <Route path="/ohjeet/dashboard" component={InstructionsDashboard} />
          <Route path="/ohjeet">
            <Redirect to="/ohjeet/sensotrend-connect" />
          </Route>
          <Route path="/api">
            <Redirect to="/liitetty" />
          </Route>
          <Route path="/signin">
            <Redirect to="/tervetuloa" />
          </Route>
          <Route path="/">
            <Redirect to="/tervetuloa" />
          </Route>
        </Switch>
      </article>
      <Footer />
    </Router >
  );
}

export default Routes;
