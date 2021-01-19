import React from 'react';
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div>
        <Link className="inline" to="/">Sensotrend Connect</Link> v{process.env.REACT_APP_VERSION}
      </div>
      <div>
        &copy;2020 <a className="inline" href="/">Sensotrend Oy</a>
      </div>
      <div>
        <span><Link className="inline" to="/eula">Käyttöehdot</Link></span>
        <span className="separator">&middot;</span>
        <span><Link className="inline" to="/privacy">Tietosuoja</Link></span>
        <span className="separator">&middot;</span>
        <span><Link className="inline" to="/instructions">Ohjeet</Link></span>
      </div>
    </footer>
  );
}

export default Footer;
