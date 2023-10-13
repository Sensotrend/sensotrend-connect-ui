import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

function GoodBye() {
  const { t } = useTranslation('translations');
  return (
    <Fragment>
      <main id='privacy' className="textPage">
        <h1>
          Tietojen siirto Sensotrendin palveluiden ja Omatietovarannon välillä päättyy 30.11.2023
        </h1>
        <small>Päivitämme tätä sivua sitä mukaa kun asia etenee.</small>
        <hr/>
        <p>
          <small>
            <strong>Päivitetty kansainvälisenä epäonnistumisen päivänä 13.10.2023</strong>
          </small>
        </p>
        <p>
          Tietojen siirto Sensotrendin palveluiden ja Omatietovarannon välillä päättyy 30.11.2023.
        </p>
        <p>
          Omatietovarannosta piti tulla terveys- ja hyvinvointisovellusten ekosysteemi, jossa
          kansalainen pääsee itse jakamaan terveys- ja hyvinvointitietojaan eri sovelluksille ja
          myös terveydenhuoltoon. Näin ei kuitenkaan ole tapahtunut, eikä tilanteeseen ole
          odotettavissa mitään parannusta lähitulevaisuudessa. Sen sijaan tietojen tallentaminen
          Omatietovarantoon aiheuttaa meille toimijana kasvavassa määrin kustannuksia.
          Omatietovarannon hidaskin kehitys on lisäksi etenemässä meidän nähdäksemme väärään
          suuntaan. Vielä tarkempia perusteluita päätöksellemme löytyy <a
          href="https://www.linkedin.com/posts/mikaelrinnetmaki_sote-digitalisaatio-kanta-activity-7114349863919628288-iOUT">Mikaelin
          kirjoittamasta LinkedIn-artikkelista</a>. 
        </p>
        <p>
          Olemme siis päättäneet kytkeä palvelumme irti Omatietovarannosta joulukuun alkuun
          mennessä.
        </p>
        <h2 id="what-changes">Mikä muuttuu?</h2>
        <p>
          Tulemme jatkossakin käsittelemään terveys- ja hyvinvointitietoja ennen kaikkea
          kansalaisen oikeuksia kunnioittaen ja tietoturvaan ja -suojaan panostaen.
          Tulevaisuudessakin kaikki eri pilvipalveluihin (Google Fit, Dropbox, Wellmo jne.)
          tallennetut tiedot pysyvät tallennettuina niihin palveluihin. Haemme tiedot oman
          palvelumme osaksi, esimerkiksi visualisointeihin, vain tarpeen mukaan.
        </p>
        <p>
          Omatietovarantoon tähän asti ladattujen tietojen osalta toiminta kuitenkin muuttuu.
          Jatkossa Sensotrend Uploader -sovelluksella lataamasi tiedot tallentuvat Sensotrendin
          palveluun. Nightscout Connect -palvelun toiminta puolestaan näillä näkymin lakkaa
          kokonaan.
        </p>
        <h2 id="required-actions">Mitä sinun tarvitsee tehdä?</h2>
        <p>Juuri nyt sinun ei tarvitse tehdä mitään.</p>
        <p>
          Muutoksen vuoksi tietosuojaselosteemme ja käyttöehtomme tulevat päivittymään. Jatkaaksesi
          palveluidemme käyttöä sinun on hyväksyttävä uudet käyttöehdot. Kerromme erikseen, kun
          tämä on mahdollista.
        </p>
        <p>
          Pyrimme myös mahdollistamaan Omatietovarantoon jo tallennettujen tietojen helpon
          siirtämisen Sensotrendin palveluun, jotta tietojen käyttö olisi mahdollista jatkossakin.
          Kerromme lisää tästäkin piakkoin.
        </p>
        <p>
          Tavoitteenamme on saada tarvittavat muutokset toteutettua kansainväliseen diabetespäivään
          14.11.2023 mennessä.
        </p>
        <p>
          Kuulemme mielellämme kaikista ajatuksista ja mahdollisista huolista, joita tämä muutos
          herättää. Otathan yhteyttä osoitteeseen <a
          href="mailto:info@sensotrend.com">info@sensotrend.com</a>.
        </p>
        <p className="signature">
          Parhain terveisin,<br/>
          <i>- Sensotrendin tiimi</i>
        </p>
        <h3 id="more-info">Lisätietoja:</h3>
        <ul>
        <li>
            Luonnos uudesta tietosuojaselosteesta: <a
            href="https://dev.sensotrend.fi/dashboard/privacy">https://dev.sensotrend.fi/dashboard/privacy</a>
          </li>
          <li>
            Luonnos uusista käyttöehdoista: <a
            href="https://dev.sensotrend.fi/dashboard/eula">https://dev.sensotrend.fi/dashboard/eula</a>
          </li>
          <li>
            Tarkempaa tietoa Nightscout.fi-palvelun osalta:  <a
            href="https://nightscout.fi/shutdown">https://nightscout.fi/shutdown</a>
          </li>
        </ul>
      </main>
    </Fragment>
  );
}

export default GoodBye;
