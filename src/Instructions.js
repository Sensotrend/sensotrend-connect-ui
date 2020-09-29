import React, { Fragment } from 'react';

import CallToAction from './CallToAction';
import signupImage from './images/sensotrend_connect_kirjautuminen_fi.png';
import loginImage from './images/sensotrend_connect_old_login_eng.png';
import './instructions.css';

function Instructions() {
  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
      </header>
      <main id="instructions">
        <section>
          <p>
            Sensotrend Hoitopolku -palvelukokonaisuuden avulla tietosi tallennetaan Omatietovarantoon ja visualisoidaan omahoitoasi tukevalla tavalla.
          </p>
          <p className="smiley-helper">
            <span className="smiley-helper-face">😊</span>
            Näillä ohjeilla autamme sinua palvelukokonaisuuden käyttöönotossa, joka sinun pitää tehdä vain tämän yhden kerran.
          </p>
        </section>
        <section className="numbered-section">
          <p>
            Ensiksi otamme käyttöön Sensotrend Connect -palvelun tiedonsiirtoa varten.
          </p>
          <p>
            Mene osoitteeseen <a href="https://connect.sensotrend.fi" target="_blank">https://connect.sensotrend.fi</a> (1).
            Tässä vaiheessa voit kirjautua sisään sinulla jo olevilla Sensotrend-käyttäjätunnuksilla “Kirjaudu sisään!” painikkeella (2).
            Voit myös rekisteröityä uutena käyttäjänä “Rekisteröidy!”-painikkeella (3).
          </p>
          <figure>
            <img src={signupImage} alt="Kirjautuminen Sensotrend Connect palveluun" />
          </figure>
        </section>
        <section className="numbered-section">
          <b>Jos valitsit kohdassa 1.1 “Kirjaudu sisään!”</b>, sinut ohjataan kirjautumissivulle. Voit kirjautua Sensotrend-tunnuksillasi antamalla sähköpostiosoitteesi ja salasanasi (1)
          ja painamalla tämän jälkeen “OK”-painiketta (2). Voit suorittaa kirjautumisen myös Google- tai Facebook-tunnuksillasi käyttäen sinisiä painikkeita.
        <img src={loginImage} alt="Old Sensotrend Connect login view" />
        </section>

        <section className="numbered-section">
          <b>Jos valitsit kohdassa 1.1 “Rekisteröidy!”</b>, sinut ohjataan rekisteröitymissivulle. Anna sivulle nimesi, sähköpostiosoitteesi ja valitse itsellesi salasana (1) ja paina tämän jälkeen “OK”-painiketta (2). Lähetämme sähköpostiisi vahvistusviestin.

          <img src="images/sensotrend_connect_luo_kayttajatunnus_fi.png" alt="Rekisteröidy Sensotrend Connect palveluun" />

                Nyt palvelu pyytää sinulta vahvistuskoodia, jonka lähetimme sähköpostiisi. Voit kirjoittaa koodin “Vahvistuskoodi”-kenttään (1) ja painaa “OK”-painiketta (2) tai vaihtoehtoisesti vahvistaa kirjautumisesi sähköpostiviestissä olevalla linkillä.
        <img src="images/sensotrend_connect_tarkista_sposti_fi.png" alt="Tarkista sähköposti" />
        </section>

        <section className="numbered-section">
          Seuraavaksi sinut ohjataan Omatietovarannon kirjautumiseen. Valitse tunnistustapa, suorita tunnistautuminen ja paina lopuksi tunnistautumisikkunan “Jatka palveluun” -painiketta (1).
        <img src="images/omakanta_tunnistautuminen_fi.png" alt="Omakanta tunnistautuminen" />
        </section>

        <section className="numbered-section">
          Lopuksi Omatietovaranto pyytää sinua hyväksymään Sensotrend Connect -palvelun käyttöoikeudet “Hyväksyn”-painikkeella (1).
        <img src="images/omakanta_Sensotrend_Connect_hyvaksyminen_fi.png" alt="Omakanta Sensotrend Connectin oikeuksien hyväksyminen" />
        </section>

        <section>
          <p className="smiley-helper">
            <span className="smiley-helper-face">😀</span>
          Ensimmäinen vaihe on nyt valmis. </p>
          <p>Tarvitset Seuraavaksi sovellukset tietojen siirtoon ja katseluun. Vielä siis hetki kärsivällistä puurtamista.</p>
        </section>

      </main>
    </Fragment>
  );
}

export default Instructions;
