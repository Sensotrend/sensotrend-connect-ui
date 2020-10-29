import React from 'react';
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div>
        Sensotrend Connect v{process.env.REACT_APP_VERSION} &copy;2020 <Link className="inline"
        to="/">Sensotrend Oy</Link>
      </div>
      <div>
        <span><Link className="inline" to="/eula">Käyttöehdot</Link></span> &middot; <span>
          <Link className="inline" to="/privacy">Tietosuoja</Link></span> &middot; <span>
          <Link className="inline" to="/ohjeet">Ohjeet</Link></span>
      </div>
    </footer>
  );
}

export default Footer;
