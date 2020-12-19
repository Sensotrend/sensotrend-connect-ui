import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import manufacturerImage from './images/manufacturer.svg';
import ceImage from './images/ce.svg';

import './instructions.css';

function InstructionsLanding() {

  return (
    <Fragment>
      <header>
        <h1>Ohjeet</h1>
      </header>
      <main id="instructions">
        <section id="onboarding">
          <p>Sensotrendin palvelukokonaisuuden avulla laitteidesi keräämät tiedot pääsevä hyötykäyttöön. Välitämme ne Kanta-palveluihin kuuluvaan Omatietovarantoon, josta sekä sinä että halutessasi sinua hoitava ammattilainen pääsevät tarkastelemaan niitä kehittyneiden visualisointiemme avulla.</p>
        </section>
        <section id="connect">
          <h2>Käyttöönotto (Sensotrend Connect)</h2>
          <p><Link to="/instructions/sensotrend-connect">Käyttöönotto-ohjeet</Link></p>
          <small>Sensotrend Connect -palvelu on tarkoitettu siirtämään, ja tarvittaessa muuntamaan, rakenteisessa muodossa tallennettuja diabeteksen tarkkailussa ja hoidossa käytettäviä tietoja palvelusta toiseen käyttäjän antaman luvan perusteella.</small>
          <p></p>
          <table>
            <tr>
              <td width="100"><img className="labeling" src={ceImage} alt="CE" width="50" /></td>
              <td width="300"><small>Sensotrend Connect on luokan I lääkinnällinen laite.</small></td>
              <td width="100"><img className="labeling" src={manufacturerImage} alt="Valmistaja" width="50" /></td>
              <td width="300"> <small>
                <address>
                  Sensotrend Oy<br />
                  Tampellan esplanadi 19 A 55<br />
                  FI-33180 Tampere<br />
                  <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>
                </address>
                </small></td>
            </tr>
          </table>
        </section>
        <section id="upload">
          <h2>Tiedonsiirto (Sensotrend Uploader)</h2>
          <p><Link to="/instructions/uploaders">Laitekohtaiset tiedonsiirto-ohjeet</Link></p>
          <small>Sensotrend Uploader -tietokonesovellus on tarkoitettu siirtämään, ja tarvittaessa muuntamaan, diabeteksen tarkkailussa ja hoidossa käytettäviä tietoja kotihoidossa käytettävistä mittalaitteista tietovarastoihin Sensotrend Connect -palvelun avulla. Sovellus on tarkoitettu diabeetikoiden tukihenkilöille, perheenjäsenille ja aikuisille diabeetikoille, joilla ei ole sovelluksen käyttöä estäviä rajoituksia.</small>
          <p></p>
          <table>
            <tr>
              <td width="100"><img className="labeling" src={ceImage} alt="CE" width="50" /></td>
              <td width="300"><small>Sensotrend Uploader on luokan I lääkinnällinen laite.</small></td>
              <td width="100"><img className="labeling" src={manufacturerImage} alt="Valmistaja" width="50" /></td>
              <td width="300"><small>
                <address>
                  Sensotrend Oy<br />
                  Tampellan esplanadi 19 A 55<br />
                  FI-33180 Tampere<br />
                  <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>
                </address>
              </small></td>
            </tr>
          </table>
        </section>
        <section id="dashboard">
          <h2>Tietojen katselu (Sensotrend Dashboard)</h2>
          <p><Link to="/instructions/dashboard">Ohjeet tietojen hyödyntämiseen</Link></p>
          <section>
          <small>Sensotrend Dashboard -web-sovellus on tarkoitettu tarjoamaan työkaluja insuliinilla hoidetun diabeteksen seurantaan ammattilaisille, tukihenkilöille, perheenjäsenille ja aikuisille diabeetikoille, joilla ei ole sovelluksen käyttöä estäviä rajoituksia.</small>
          <p></p>
          <table>
            <tr>
              <td width="100"><img className="labeling" src={ceImage} alt="CE" width="50" /></td>
              <td width="300"><small>Sensotrend Dashboard on luokan I lääkinnällinen laite.</small></td>
              <td width="100"><img className="labeling" src={manufacturerImage} alt="Valmistaja" width="50" /></td>
              <td width="300"><small>
                <address>
                  Sensotrend Oy<br />
                  Tampellan esplanadi 19 A 55<br />
                  FI-33180 Tampere<br />
                  <a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>
                </address>
              </small></td>
            </tr>
          </table>
        </section>
        </section>
      </main>
    </Fragment >
  );
}

export default InstructionsLanding;
