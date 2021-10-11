import { BrowserRouter as Router, Redirect, Route, Switch } from "react-router-dom";

import { requestedLanguage } from './i18n';
import Download from './Download';
import Eula from './Eula';
import ScrollToTop from './ScrollToTop';
import Uploader from './Uploader';

const base = process.env.PUBLIC_URL;
const supportsHistory = 'pushState' in window.history;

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
  return (
    <Router basename={base} forceRefresh={!supportsHistory}>
      <Switch>
        <Route path="/dashboard">
          <RedirectExternal to="/dashboard/agp" />
        </Route>
        <Route path="/uploader" component={Uploader} />
        <Route path={['/download/:os', '/download']} component={Download} />
        <Route path="/eula" component={Eula} />
        <Route path="/">
          <Redirect to="/uploader" />
        </Route>
      </Switch>
      <ScrollToTop />
    </Router>
  );
}

export default Routes;
