import React, { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BrowserRouter as Router, Link, Redirect, Route, Switch,
} from 'react-router-dom';

import { SENSOTREND } from './api';
import Bye from './Bye';
import ConnectKantaPHR from './ConnectKantaPHR';
import Connected from './Connected';
import Download from './Download';
import Devices from './Devices';
import Eula from './Eula';
import Footer from './Footer';
import GoodBye1 from './GoodBye1';
import GoodBye2 from './GoodBye2';
import GoodBye3 from './GoodBye3';
import Instructions from './Instructions';
import InstructionsConnectSE from './InstructionsConnectSE';
import InstructionsLanding from './InstructionsLanding';
import InstructionsDashboardIntro from './InstructionsDashboardIntro';
import InstructionsLinks from './InstructionsLinks';
import InstructionsPrint from './InstructionsPrint';
import InstructionsUploader from './InstructionsUploader';
import InstructionsUploaderAbbottLibre from './InstructionsUploaderAbbottLibre';
import InstructionsUploaderAbbottLite from './InstructionsUploaderAbbottLite';
import InstructionsUploaderAbbottNeo from './InstructionsUploaderAbbottNeo';
import InstructionsUploaderAbbottXtra from './InstructionsUploaderAbbottXtra';
import InstructionsUploaderAnimas from './InstructionsUploaderAnimas';
import InstructionsUploaderAscensiaContour from './InstructionsUploaderAscensiaContour';
import InstructionsUploaderAscensiaContourNextMeter from './InstructionsUploaderAscensiaContourNextMeter';
import InstructionsUploaderCaresens from './InstructionsUploaderCaresens';
import InstructionsUploaderCaresensBt from './InstructionsUploaderCaresensBt';
import InstructionsUploaderDexcom from './InstructionsUploaderDexcom';
import InstructionsUploaderInsuletOmnipod from './InstructionsUploaderInsuletOmnipod';
import InstructionsUploaderInsuletOmnipodDASH from './InstructionsUploaderInsuletOmnipodDASH';
import InstructionsUploaderMedtronic from './InstructionsUploaderMedtronic';
import InstructionsUploaderMedtronic6xG from './InstructionsUploaderMedtronic6xG';
import InstructionsUploaderOneTouchVerio from './InstructionsUploaderOneTouchVerio';
import InstructionsUploaderOneTouchVerioIQ from './InstructionsUploaderOneTouchVerioIQ';
import InstructionsUploaderOneTouchUltraMini from './InstructionsUploaderOneTouchUltraMini';
import InstructionsUploaderOneTouchUltra2 from './InstructionsUploaderOneTouchUltra2';
import InstructionsUploaderReliOn from './InstructionsUploaderReliOn';
import InstructionsUploaderRoche from './InstructionsUploaderRoche';
import InstructionsUploaderSE from './InstructionsUploaderSE';
import InstructionsUploaderTandem from './InstructionsUploaderTandem';
import InstructionsUploaderTrividia from './InstructionsUploaderTrividia';
import InstructionsUploaderTrividiaGo from './InstructionsUploaderTrividiaGo';
import InstructionsUploaders from './InstructionsUploaderDev';
import Privacy from './Privacy';
import Ready from './Ready';
import Registered from './Registered';
import ScrollToTop from './ScrollToTop';
import Upload from './Upload';
import Uploader from './Uploader';
import Uploaders from './Uploaders';
import UserSettingsContext from './UserSettingsContext';
import View from './View';
import Welcome from './Welcome';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Pages that only forwarded the visitor to Sensotrend's other services.
const externalRedirects = {
  '/dashboard': `${SENSOTREND}/dashboard/agp`,
  '/sharing': `${SENSOTREND}/dashboard/sharing/`,
  '/nightscout-direct': `${SENSOTREND}/api/authenticate/nightscout?redirect=${encodeURIComponent(`${SENSOTREND}/dashboard/agp`)}`,
  '/nightscout-connect': 'https://connect.nightscout.fi/',
};

function RedirectExternal({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}

// The end-of-service notices are current; every other page is kept as an archive.
const currentPages = ['/', '/goodbye-1', '/goodbye-2'];

function ArchiveNotice() {
  const { t } = useTranslation('translations');
  return (
    <Route
      render={({ location }) => (currentPages.includes(location.pathname) ? null : (
        <aside className="archive-notice">
          <strong>
            {t('Data transfer between Sensotrend services and Kanta PHR has ended on December 1, 2023')}
          </strong>
          {' '}
          {t('This page has been preserved as an archive of the Sensotrend Connect service. Its content is no longer up to date.')}
          {' '}
          <Link to="/">{t('Read more')}</Link>
        </aside>
      ))}
    />
  );
}

function Routes() {
  const { userSettings, setUserSettings } = useContext(UserSettingsContext);

  const search = document.location.search || '';
  const devicesMatch = search.match(/(\?d=|&d=)([^&]+)/) || [];
  const preselectedDevices = devicesMatch[2];

  useEffect(() => {
    if (preselectedDevices !== userSettings.preselectedDevices) {
      setUserSettings({ ...userSettings, preselectedDevices });
    }
  }, [preselectedDevices, setUserSettings, userSettings]);

  return (
    <Router basename={base}>
      <article>
        <ArchiveNotice />
        <Switch>
          <Route exact path="/" component={GoodBye3} />
          <Route path="/goodbye-1" component={GoodBye1} />
          <Route path="/goodbye-2" component={GoodBye2} />
          <Route path="/goodbye-3">
            <Redirect to="/" />
          </Route>
          {/* The app used to live under www.sensotrend.fi/connect/ */}
          <Route path="/connect" render={({ location }) => (
            <Redirect to={{ ...location, pathname: location.pathname.replace(/^\/connect/, '') || '/' }} />
          )} />
          {Object.entries(externalRedirects).map(([path, to]) => (
            <Route key={path} path={path}>
              <RedirectExternal to={to} />
            </Route>
          ))}

          {/* The onboarding flow, kept as an archive */}
          <Route path="/welcome" component={Welcome} />
          <Route path="/registered" component={Registered} />
          <Route path="/kanta" component={ConnectKantaPHR} />
          <Route path="/connected" component={Connected} />
          <Route path="/coming" component={Connected} />
          <Route path="/ready" component={Ready} />
          <Route path="/devices" component={Devices} />
          <Route path="/uploaders" component={Uploaders} />
          <Route path="/uploader" component={Uploader} />
          <Route path="/download/:os" component={Download} />
          <Route path="/upload" component={Upload} />
          <Route path="/view" component={View} />
          <Route path="/bye" component={Bye} />

          <Route path="/eula" component={Eula} />
          <Route path="/privacy" component={Privacy} />

          <Route path="/instructions/sensotrend-connect" component={Instructions} />
          <Route path="/instructions/print" component={InstructionsPrint} />
          <Route path="/instructions/sensotrend-connectSE" component={InstructionsConnectSE} />
          <Route path="/instructions/sensotrend-uploader" component={InstructionsUploader} />
          <Route path="/instructions/sensotrend-uploaderSE" component={InstructionsUploaderSE} />
          <Route path="/instructions/sensotrend-dashboard-intro" component={InstructionsDashboardIntro} />
          <Route path="/instructions/linkit" component={InstructionsLinks} />
          <Route path="/instructions/uploader-abbottLibre" component={InstructionsUploaderAbbottLibre} />
          <Route path="/instructions/uploader-abbottLite" component={InstructionsUploaderAbbottLite} />
          <Route path="/instructions/uploader-abbottNeo" component={InstructionsUploaderAbbottNeo} />
          <Route path="/instructions/uploader-abbottXtra" component={InstructionsUploaderAbbottXtra} />
          <Route path="/instructions/uploader-animas" component={InstructionsUploaderAnimas} />
          <Route path="/instructions/uploader-ascensiaContour" component={InstructionsUploaderAscensiaContour} />
          <Route path="/instructions/uploader-ascensiaContourNextMeter" component={InstructionsUploaderAscensiaContourNextMeter} />
          <Route path="/instructions/uploader-caresens" component={InstructionsUploaderCaresens} />
          <Route path="/instructions/uploader-caresensBt" component={InstructionsUploaderCaresensBt} />
          <Route path="/instructions/uploader-dexcom" component={InstructionsUploaderDexcom} />
          <Route path="/instructions/uploader-insuletOmnipod" component={InstructionsUploaderInsuletOmnipod} />
          <Route path="/instructions/uploader-insuletOmnipodDASH" component={InstructionsUploaderInsuletOmnipodDASH} />
          <Route path="/instructions/uploader-medtronic" component={InstructionsUploaderMedtronic} />
          <Route path="/instructions/uploader-medtronic6xG" component={InstructionsUploaderMedtronic6xG} />
          <Route path="/instructions/uploader-oneTouchVerio" component={InstructionsUploaderOneTouchVerio} />
          <Route path="/instructions/uploader-oneTouchVerioIQ" component={InstructionsUploaderOneTouchVerioIQ} />
          <Route path="/instructions/uploader-oneTouchUltraMini" component={InstructionsUploaderOneTouchUltraMini} />
          <Route path="/instructions/uploader-oneTouchUltra2" component={InstructionsUploaderOneTouchUltra2} />
          <Route path="/instructions/uploader-reliOn" component={InstructionsUploaderReliOn} />
          <Route path="/instructions/uploader-roche" component={InstructionsUploaderRoche} />
          <Route path="/instructions/uploader-tandem" component={InstructionsUploaderTandem} />
          <Route path="/instructions/uploader-trivia" component={InstructionsUploaderTrividia} />
          <Route path="/instructions/uploader-triviaGo" component={InstructionsUploaderTrividiaGo} />
          <Route path={['/instructions/uploader', '/instructions/uploaders']} component={InstructionsUploaders} />
          <Route strict path="/instructions" component={InstructionsLanding} />
          <Route path="/ohjeet" render={({ location }) => (
            <Redirect to={{ ...location, pathname: location.pathname.replace('/ohjeet', '/instructions') }} />
          )} />
          <Redirect to="/" />
        </Switch>
        <ScrollToTop />
      </article>
      <Footer />
    </Router>
  );
}

export default Routes;
