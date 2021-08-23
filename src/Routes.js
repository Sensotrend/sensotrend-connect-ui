import React, { Fragment, useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Redirect, Route, Switch } from "react-router-dom";

import { API, checkForError, defaultRequestConfig, getJson } from './api';
import { requestedLanguage } from './i18n';
import Download from './Download';
import Devices from './Devices';
import Eula from './Eula';
import InstructionsLanding from './InstructionsLanding';
import Privacy from './Privacy';
import Registered from './Registered';
import ScrollToTop from './ScrollToTop';
import Uploader from './Uploader';
import Uploaders from './Uploaders';
import UserSettingsContext from './UserSettingsContext';
import Upload from './Upload';
import View from './View';
import Bye from './Bye';

const base = process.env.PUBLIC_URL;
const supportsHistory = 'pushState' in window.history;
const noUser = {};

// Check whether we're just running in dev mode.
// In that case, don't try to redirect...
export const dev = (document.location.host.indexOf(':3000') > 0) || document.location.hostname.indexOf('poolpraxdev') >= 0;
if (dev) {
  console.log('Running in dev mode, with external links disabled.');
  console.log('Requested language', requestedLanguage);
}

function RedirectExternal({ to }) {
  if (dev) {
    const redirectMatch = to.match(/(\?redirect=|&redirect=)([^&]+)/) || [];
    const redirect = redirectMatch.length ? decodeURIComponent(redirectMatch[2]) : '/connect';
    console.log(`In production would redirect to ${to}`);
    document.location = redirect;
  } else if (navigator.userAgent !== 'ReactSnap') {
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

  const devicesMatch = search.match(/(\?d=|&d=)([^&]+)/) || [];
  const preselectedDevices = devicesMatch[2];

  useEffect(() => {
    if (preselectedDevices !== userSettings.preselectedDevices
      || token !== userSettings.token) {
      setUserSettings({
        ...userSettings,
        preselectedDevices,
        token,
      });
    }
  }, [preselectedDevices, setUserSettings, token, userSettings]);


  useEffect(() => {
    let active = true;
    if (navigator.userAgent === 'ReactSnap') {
      // No user data to snapshots!
      setUser(noUser);
    } else if (user === undefined) {
      fetch(`${API}/user`, defaultRequestConfig)
        .then(checkForError)
        .then(getJson)
        .then((user) => {
          setUser(user);
          setUserSettings({
            ...userSettings,
            user,
          });
        })
        .catch(() => {
          // no user
          if (active) {
            setUser(noUser);
          }
        });
    }
    return (() => {
      active = false;
    });
  }, [user, setUser, setUserSettings, userSettings]);

  function ProtectedRoute({ children, ...rest }) {
    return (
      <Route
        {...rest}
        render={() =>
          ((user !== noUser) || dev)
            ? (
              <Fragment>
                {children}
              </Fragment>
            ) : (
              <RedirectExternal
                to={`/signin/?redirect=${encodeURIComponent(document.location.href)
                  }${userSettings.preselectedDevices
                    ? `?d=${userSettings.preselectedDevices}`
                    : ''
                  }${userSettings.token
                    ? `${userSettings.preselectedDevices ? '&' : '?'}t=${userSettings.token}`
                    : ''
                  }${requestedLanguage
                    ? `${(userSettings.preselectedDevices || userSettings.token) ? '&' : '?'}l=${requestedLanguage}`
                    : ''
                  }`}
              />
            )
        }
      />
    );
  }

  if (user === undefined) {
    // Still initializing
    return (
      <div>...</div>
    );
  }

  return (
    <Router basename={base} forceRefresh={!supportsHistory}>
      <Switch>
        <Route path="/signin">
          <RedirectExternal
            to={`/api/smart?iss=diabetes-dossier.ch/uat&redirect=${encodeURIComponent(
              `${document.location.href.substring(0, document.location.href.lastIndexOf('/'))
              }/registered${document.location.search
              }${requestedLanguage
                ? `${document.location.search.length ? '&' : '?'}l=${requestedLanguage}`
                : ''
              }`
            )
              }${requestedLanguage ? `&l=${requestedLanguage}` : ''}`}
          />
        </Route>
        <Route path="/dashboard">
          <RedirectExternal to="/dashboard/agp" />
        </Route>
        <ProtectedRoute path="/registered">
          <Registered />
        </ProtectedRoute>
        <Route path="/devices" component={Devices} />
        <Route path="/uploaders" component={Uploaders} />
        <Route path="/uploader" component={Uploader} />
        <Route path="/download/:os" component={Download} />
        <Route path="/upload" component={Upload} />
        <Route path="/view" component={View} />
        <Route path="/eula" component={Eula} />
        <Route path="/privacy" component={Privacy} />
        <Route strict path="/instructions" component={InstructionsLanding} />
        <Route path="/bye" component={Bye} />
        <Route path="/">
          <Redirect to="/registered" />
        </Route>
      </Switch>
      <ScrollToTop />
    </Router>
  );
}

export default Routes;
