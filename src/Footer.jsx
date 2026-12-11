import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Footer() {
  const { t } = useTranslation('translations');

  return (
    <footer>
      <div>
        <Link className="inline" to="/">
          Sensotrend Connect
        </Link>{' '}
        v{__APP_VERSION__}
      </div>
      <div>
        &copy;2020+{' '}
        <a className="inline" href="https://www.sensotrend.com/">
          Sensotrend Oy
        </a>
      </div>
      <div>
        <span>
          <Link className="inline" to="/eula">
            {t('Terms of use') /* FIXME: or is it EULA? */}
          </Link>
        </span>
        <span className="separator">&middot;</span>
        <span>
          <Link className="inline" to="/privacy">
            {t('Privacy')}
          </Link>
        </span>
        <span className="separator">&middot;</span>
        <span>
          <Link className="inline" to="/instructions">
            {t('Instructions')}
          </Link>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
