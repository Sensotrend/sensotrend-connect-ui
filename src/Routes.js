import React from 'react';
import { BrowserRouter as Router, Link, Route, Switch } from "react-router-dom";
import Register from './Register';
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
            <RedirectExternal to="/dashboard-new/sharing/" />
          </Route>
          <Route path="/register" component={Register} />
          <Route path="/" component={Welcome} />
        </Switch>
      </article>
      <footer>
        <span>v.1.0.1 &copy;2020 Sensotrend Oy</span> &middot; <span><Link className="inline"
        to="/ehdot">Käyttöehdot</Link></span> &middot; <span><Link className="inline"
        to="/yksityisyys">Tietosuoja</Link></span> &middot; <span><Link className="inline"
        to="/ohjeet">Ohjeet</Link></span>
      </footer>
    </Router >
  );
}

export default Routes;
