import React from 'react';
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div>Sensotrend Connect v{process.env.REACT_APP_VERSION} &copy;2020 Sensotrend Oy</div>
      <div>
        <span><Link className="inline" to="/ehdot">Käyttöehdot</Link></span> &middot; <span>
          <Link className="inline" to="/yksityisyys">Tietosuoja</Link></span> &middot; <span>
          <Link className="inline" to="/ohjeet">Ohjeet</Link></span>
      </div>
    </footer>
  );
}

export default Footer;
